
import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import { CartProvider } from "./context/CartContext.jsx";
import About from "./pages/About.jsx";
import Account from "./pages/Account.jsx";
import Cart from "./pages/Cart.jsx";
import Checkout from "./pages/Checkout.jsx";
import Contact from "./pages/Contact.jsx";
import Gallery from "./pages/Gallery.jsx";
import Home from "./pages/Home.jsx";
import Products from "./pages/Products.jsx";
import Sitemap from "./pages/Sitemap.jsx";
import StoreLocator from "./pages/StoreLocator.jsx";
import Support from "./pages/Support.jsx";
import Technology from "./pages/Technology.jsx";
import { useScrollReveal } from "./hooks/useScrollReveal.js";
import readApiJson from "./utils/readApiJson.js";
import apiFetch from "./utils/apiFetch.js";

function RequireAuth({ children }) {
  const [authState, setAuthState] = useState("checking");
  const location = useLocation();

  useEffect(() => {
    let active = true;

    async function checkSession() {
      try {
        const response = await apiFetch("/api/auth/me");
        const result = await readApiJson(response, "Account service is unavailable.");
        if (active) setAuthState(result.account ? "authenticated" : "signed-out");
      } catch {
        if (active) setAuthState("signed-out");
      }
    }

    checkSession();
    return () => {
      active = false;
    };
  }, []);

  if (authState === "checking") {
    return (
      <section className="page-section">
        <div className="content-width">
          <p className="account-checking" role="status">Checking your account...</p>
        </div>
      </section>
    );
  }

  if (authState === "signed-out") {
    return <Navigate to="/account" replace state={{ from: location }} />;
  }

  return children;
}

export default function App() {
  const { pathname } = useLocation();
  useScrollReveal(pathname);

  return (
    <CartProvider>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collections" element={<Products />} />
          <Route path="/technology" element={<Technology />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/store-locator" element={<StoreLocator />} />
          <Route path="/support" element={<Support />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/sitemap" element={<Sitemap />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/account" element={<Account />} />
          <Route path="/checkout" element={<RequireAuth><Checkout /></RequireAuth>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
    </CartProvider>
  );
}
