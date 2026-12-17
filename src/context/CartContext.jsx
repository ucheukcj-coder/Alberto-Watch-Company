
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import apiFetch from "../utils/apiFetch.js";

const CartContext = createContext(null);
const STORAGE_KEY = "alberto-shopping-cart";
const SELECTED_KEY = "alberto-selected-items";
const CART_ID_KEY = "alberto-cart-id";

function getSavedCartId() {
  try {
    const savedId = localStorage.getItem(CART_ID_KEY);
    if (savedId && /^[0-9a-f-]{36}$/i.test(savedId)) return savedId;

    const cartId = crypto.randomUUID();
    localStorage.setItem(CART_ID_KEY, cartId);
    return cartId;
  } catch {
    return crypto.randomUUID();
  }
}

function getSavedCart() {
  try {
    const savedCart = localStorage.getItem(STORAGE_KEY);
    return savedCart ? JSON.parse(savedCart) : [];
  } catch {
    return [];
  }
}

function getSavedSelected() {
  try {
    const saved = localStorage.getItem(SELECTED_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(getSavedCart);
  const [cartId] = useState(getSavedCartId);
  const [hasLocalCart] = useState(() => localStorage.getItem(STORAGE_KEY) !== null);
  const [cartReady, setCartReady] = useState(false);
  const [selectedIds, setSelectedIds] = useState(() => {
    const saved = getSavedSelected();
    // Only keep IDs that exist in cart
    return saved.filter((id) => cart.some((item) => item.id === id));
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(SELECTED_KEY, JSON.stringify(selectedIds));
  }, [selectedIds]);

  useEffect(() => {
    let active = true;

    async function restoreCart() {
      try {
        const response = await apiFetch(`/api/carts/${cartId}`);
        if (response.ok && !hasLocalCart) {
          const result = await response.json();
          setCart(result.cart.items || []);
          setSelectedIds(result.cart.selectedIds || []);
        }
      } catch {
        // Keep the locally saved cart when the API is unavailable.
      } finally {
        if (active) setCartReady(true);
      }
    }

    restoreCart();
    return () => {
      active = false;
    };
  }, [cartId, hasLocalCart]);

  useEffect(() => {
    if (!cartReady) return undefined;

    const timeoutId = setTimeout(() => {
      apiFetch(`/api/carts/${cartId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.map(({ id, quantity }) => ({ id, quantity })),
          selectedIds,
        }),
      }).catch(() => {
        // Local storage remains the fallback if the API is unavailable.
      });
    }, 250);

    return () => clearTimeout(timeoutId);
  }, [cart, selectedIds, cartId, cartReady]);

  function addToCart(product) {
    setCart((currentCart) => {
      const existingItem = currentCart.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });
  }

  function removeFromCart(productId) {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== productId)
    );
    setSelectedIds((prev) => prev.filter((id) => id !== productId));
  }

  function updateQuantity(productId, quantity) {
    const safeQuantity = Math.max(1, Number(quantity) || 1);

    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === productId
          ? { ...item, quantity: safeQuantity }
          : item
      )
    );
  }

  function clearCart() {
    setCart([]);
    setSelectedIds([]);
  }

  function toggleSelect(productId) {
    setSelectedIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }

  function selectAll() {
    setSelectedIds(cart.map((item) => item.id));
  }

  function deselectAll() {
    setSelectedIds([]);
  }

  // Calculate values based on selected items only
  const selectedItems = cart.filter((item) => selectedIds.includes(item.id));

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const selectedCount = selectedItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const selectedSubtotal = selectedItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const allSelected = cart.length > 0 && cart.every((item) => selectedIds.includes(item.id));

  const value = useMemo(
    () => ({
      cart,
      cartCount,
      subtotal,
      selectedIds,
      selectedItems,
      selectedCount,
      selectedSubtotal,
      allSelected,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleSelect,
      selectAll,
      deselectAll,
    }),
    [
      cart,
      cartCount,
      subtotal,
      selectedIds,
      selectedItems,
      selectedCount,
      selectedSubtotal,
      allSelected,
    ]
  );

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
