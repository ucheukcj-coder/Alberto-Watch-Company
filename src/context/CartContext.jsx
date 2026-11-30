
import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "alberto-shopping-cart";
const SELECTED_KEY = "alberto-selected-items";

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
