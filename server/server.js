import "dotenv/config";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import {
  createHash,
  randomBytes,
  randomUUID,
  scrypt as scryptCallback,
  timingSafeEqual,
} from "node:crypto";
import { promisify } from "node:util";
import { MongoClient } from "mongodb";

const port = Number(process.env.PORT) || 3001;
const catalogFile = new URL("../src/data/watches.json", import.meta.url);
const catalog = JSON.parse(await readFile(catalogFile, "utf8"));
const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
  console.error("MONGODB_URI is required. Copy .env.example to .env and add your Atlas connection string.");
  process.exit(1);
}

const mongoClient = new MongoClient(mongoUri);

try {
  await mongoClient.connect();
} catch (error) {
  const isAuthenticationFailure =
    error.code === 18 ||
    error.codeName === "AuthenticationFailed" ||
    (error.code === 8000 && /auth/i.test(error.message));

  if (isAuthenticationFailure) {
    console.error("MongoDB authentication failed. Verify the Atlas database username/password and URL-encode reserved characters.");
  } else {
    const errorCode = error.code ? `, code ${error.code}` : "";
    console.error(`MongoDB connection failed (${error.name}${errorCode}). Check the URI, cluster status, and Atlas access settings.`);
  }
  process.exit(1);
}

const database = mongoClient.db(process.env.MONGODB_DB || "alberto_watch_company");
const productsCollection = database.collection("products");
const accountsCollection = database.collection("accounts");
const sessionsCollection = database.collection("sessions");
const cartsCollection = database.collection("carts");
const ordersCollection = database.collection("orders");
const paymentsCollection = database.collection("payments");
const scrypt = promisify(scryptCallback);

await productsCollection.createIndex({ id: 1 }, { unique: true });
await accountsCollection.createIndex({ email: 1 }, { unique: true });
await sessionsCollection.createIndex({ tokenHash: 1 }, { unique: true });
await sessionsCollection.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
await cartsCollection.createIndex({ cartId: 1 }, { unique: true });
await cartsCollection.createIndex({ accountId: 1 });
await ordersCollection.createIndex({ id: 1 }, { unique: true });
await ordersCollection.createIndex({ createdAt: -1 });
await ordersCollection.createIndex({ accountId: 1, createdAt: -1 });
await paymentsCollection.createIndex({ id: 1 }, { unique: true });
await paymentsCollection.createIndex({ orderId: 1 }, { unique: true });
await productsCollection.bulkWrite(
  catalog.map((product) => ({
    updateOne: {
      filter: { id: product.id },
      update: { $set: { ...product, updatedAt: new Date() } },
      upsert: true,
    },
  }))
);

function sendJson(response, status, body) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(body));
}

function parseCookies(request) {
  return Object.fromEntries(
    (request.headers.cookie || "")
      .split(";")
      .map((cookie) => cookie.trim().split("="))
      .filter(([name, value]) => name && value)
  );
}

async function getAuthenticatedAccount(request) {
  const token = parseCookies(request).store_session;
  if (!token || !/^[a-f0-9]{64}$/.test(token)) return null;

  const tokenHash = createHash("sha256").update(token).digest("hex");
  const session = await sessionsCollection.findOne({ tokenHash, expiresAt: { $gt: new Date() } });
  if (!session) return null;

  return accountsCollection.findOne({ _id: session.accountId });
}

async function createSession(account, response) {
  const token = randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  await sessionsCollection.insertOne({
    tokenHash: createHash("sha256").update(token).digest("hex"),
    accountId: account._id,
    expiresAt,
    createdAt: new Date(),
  });

  const secure = process.env.COOKIE_SECURE === "true" ? "; Secure" : "";
  response.setHeader(
    "Set-Cookie",
    `store_session=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${7 * 24 * 60 * 60}${secure}`
  );
}

function toPublicAccount(account) {
  return { id: account._id.toString(), name: account.name, email: account.email };
}

async function verifyPassword(password, storedHash) {
  const [saltHex, hashHex] = storedHash.split(":");
  if (!saltHex || !hashHex) return false;

  const expected = Buffer.from(hashHex, "hex");
  const actual = await scrypt(password, Buffer.from(saltHex, "hex"), expected.length);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

async function readJsonBody(request) {
  let body = "";

  for await (const chunk of request) {
    body += chunk;
    if (Buffer.byteLength(body) > 16_384) {
      throw Object.assign(new Error("Request body is too large."), { status: 413 });
    }
  }

  try {
    return JSON.parse(body);
  } catch {
    throw Object.assign(new Error("Request body must be valid JSON."), { status: 400 });
  }
}

async function handleAccountRequest(request, response, pathname) {
  if (request.method === "GET" && pathname === "/api/auth/me") {
    const account = await getAuthenticatedAccount(request);
    return sendJson(response, 200, { account: account ? toPublicAccount(account) : null });
  }

  if (request.method === "POST" && pathname === "/api/auth/logout") {
    const token = parseCookies(request).store_session;
    if (token && /^[a-f0-9]{64}$/.test(token)) {
      await sessionsCollection.deleteOne({ tokenHash: createHash("sha256").update(token).digest("hex") });
    }
    response.setHeader("Set-Cookie", "store_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0");
    return sendJson(response, 200, { ok: true });
  }

  if (request.method !== "POST" || !["/api/auth/register", "/api/auth/login"].includes(pathname)) {
    return false;
  }

  const payload = await readJsonBody(request);
  const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
  const password = payload.password;

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || typeof password !== "string" || password.length < 8 || password.length > 128) {
    return sendJson(response, 400, { error: "Enter a valid email and a password between 8 and 128 characters." });
  }

  if (pathname === "/api/auth/register") {
    const name = typeof payload.name === "string" ? payload.name.trim() : "";
    if (name.length < 2 || name.length > 120) {
      return sendJson(response, 400, { error: "Name must be between 2 and 120 characters." });
    }

    const salt = randomBytes(16);
    const passwordHash = await scrypt(password, salt, 64);
    const account = {
      name,
      email,
      passwordHash: `${salt.toString("hex")}:${passwordHash.toString("hex")}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    try {
      const result = await accountsCollection.insertOne(account);
      account._id = result.insertedId;
    } catch (error) {
      if (error.code === 11000) return sendJson(response, 409, { error: "An account with this email already exists." });
      throw error;
    }

    await createSession(account, response);
    return sendJson(response, 201, { account: toPublicAccount(account) });
  }

  const account = await accountsCollection.findOne({ email });
  if (!account || !(await verifyPassword(password, account.passwordHash))) {
    return sendJson(response, 401, { error: "Email or password is incorrect." });
  }

  await createSession(account, response);
  return sendJson(response, 200, { account: toPublicAccount(account) });
}

async function handleCartRequest(request, response, pathname) {
  const match = pathname.match(/^\/api\/carts\/([0-9a-f-]{36})$/i);
  if (!match) return false;

  const cartId = match[1];
  const account = await getAuthenticatedAccount(request);
  const existingCart = await cartsCollection.findOne({ cartId });
  if (existingCart && (existingCart.accountId?.toString() || null) !== (account?._id.toString() || null)) {
    return sendJson(response, 403, { error: "This cart is not available to this session." });
  }

  if (request.method === "GET") {
    if (!existingCart) return sendJson(response, 200, { cart: { items: [], selectedIds: [] } });
    const products = await productsCollection.find({ id: { $in: existingCart.items.map((item) => item.productId) } }).toArray();
    const productsById = new Map(products.map((product) => [product.id, product]));
    return sendJson(response, 200, {
      cart: {
        items: existingCart.items.map((item) => ({ ...productsById.get(item.productId), quantity: item.quantity })),
        selectedIds: existingCart.selectedIds,
      },
    });
  }

  if (request.method === "DELETE") {
    await cartsCollection.deleteOne({ cartId });
    return sendJson(response, 200, { ok: true });
  }

  if (request.method !== "PUT") return sendJson(response, 405, { error: "Method not allowed." });

  const payload = await readJsonBody(request);
  const items = payload.items;
  if (!Array.isArray(items) || items.length > 20) {
    return sendJson(response, 400, { error: "Cart must contain no more than 20 products." });
  }

  const seenIds = new Set();
  for (const item of items) {
    if (!item || typeof item.id !== "string" || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 10 || seenIds.has(item.id)) {
      return sendJson(response, 400, { error: "Cart products or quantities are invalid." });
    }
    seenIds.add(item.id);
  }

  if (seenIds.size) {
    const productCount = await productsCollection.countDocuments({ id: { $in: [...seenIds] } });
    if (productCount !== seenIds.size) return sendJson(response, 400, { error: "Cart contains an unknown product." });
  }

  const selectedIds = Array.isArray(payload.selectedIds)
    ? [...new Set(payload.selectedIds.filter((id) => seenIds.has(id)))]
    : [];
  const now = new Date();
  await cartsCollection.updateOne(
    { cartId },
    {
      $set: {
        accountId: account?._id || null,
        items: items.map(({ id, quantity }) => ({ productId: id, quantity })),
        selectedIds,
        updatedAt: now,
      },
      $setOnInsert: { createdAt: now },
    },
    { upsert: true }
  );

  return sendJson(response, 200, { ok: true });
}

async function validateOrder(payload) {
  const customer = payload?.customer;
  const items = payload?.items;

  if (
    !customer ||
    typeof customer.name !== "string" || customer.name.trim().length < 2 || customer.name.length > 120 ||
    typeof customer.email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email) || customer.email.length > 254 ||
    typeof customer.phone !== "string" || customer.phone.trim().length < 5 || customer.phone.length > 30 ||
    typeof customer.address !== "string" || customer.address.trim().length < 5 || customer.address.length > 500
  ) {
    return { error: "Enter valid name, email, phone, and delivery address details." };
  }

  if (!Array.isArray(items) || items.length === 0 || items.length > 20) {
    return { error: "Select between 1 and 20 products." };
  }

  const seenIds = new Set();

  for (const item of items) {
    if (
      !item ||
      typeof item.id !== "string" ||
      !Number.isInteger(item.quantity) ||
      item.quantity < 1 ||
      item.quantity > 10 ||
      seenIds.has(item.id)
    ) {
      return { error: "The selected products or quantities are invalid. Refresh your cart and try again." };
    }

    seenIds.add(item.id);
  }

  const products = await productsCollection.find({ id: { $in: [...seenIds] } }).toArray();
  if (products.length !== items.length) {
    return { error: "The selected products or quantities are invalid. Refresh your cart and try again." };
  }

  const productsById = new Map(products.map((product) => [product.id, product]));
  const orderItems = items.map((item) => {
    const product = productsById.get(item.id);
    return {
      id: product.id,
      brand: product.brand,
      model: product.model,
      unitPrice: product.price,
      quantity: item.quantity,
      lineTotal: product.price * item.quantity,
    };
  });

  return {
    order: {
      id: randomUUID(),
      createdAt: new Date().toISOString(),
      customer: {
        name: customer.name.trim(),
        email: customer.email.trim(),
        phone: customer.phone.trim(),
        address: customer.address.trim(),
      },
      items: orderItems,
      total: orderItems.reduce((sum, item) => sum + item.lineTotal, 0),
    },
  };
}

const server = createServer(async (request, response) => {
  try {
    const pathname = new URL(request.url, "http://localhost").pathname;
    if (request.method === "GET" && pathname === "/api/health") {
      return sendJson(response, 200, { status: "ok" });
    }

    if (pathname.startsWith("/api/auth/")) {
      const handled = await handleAccountRequest(request, response, pathname);
      if (handled !== false) return handled;
    }

    if (pathname.startsWith("/api/carts/")) {
      const handled = await handleCartRequest(request, response, pathname);
      if (handled !== false) return handled;
    }

    if (request.method === "POST" && pathname === "/api/orders") {
      const validation = await validateOrder(await readJsonBody(request));
      if (validation.error) return sendJson(response, 400, { error: validation.error });

      const account = await getAuthenticatedAccount(request);
      const payment = {
        id: randomUUID(),
        orderId: validation.order.id,
        status: "not_processed",
        provider: "none",
        amount: validation.order.total,
        currency: "USD",
        createdAt: new Date().toISOString(),
      };
      validation.order.accountId = account?._id || null;
      validation.order.paymentId = payment.id;

      await paymentsCollection.insertOne(payment);
      await ordersCollection.insertOne(validation.order);
      return sendJson(response, 201, { order: validation.order });
    }

    return sendJson(response, 404, { error: "Not found." });
  } catch (error) {
    return sendJson(response, error.status || 500, {
      error: error.status ? error.message : "Unable to save the order.",
    });
  }
});

server.listen(port, process.env.HOST || "127.0.0.1", () => {
  console.log(`Order API connected to MongoDB and listening on http://localhost:${port}`);
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => {
    server.close(async () => {
      await mongoClient.close();
      process.exit(0);
    });
  });
}