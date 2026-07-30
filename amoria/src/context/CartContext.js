"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  // ==========================================
  // LOAD CART
  // ==========================================

  useEffect(() => {
    const savedCart = localStorage.getItem("cart");

    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);

        if (Array.isArray(parsedCart)) {
          setCartItems(parsedCart);
        }
      } catch (error) {
        console.error("CART LOAD ERROR:", error);
        localStorage.removeItem("cart");
      }
    }
  }, []);

  // ==========================================
  // SAVE CART
  // ==========================================

  useEffect(() => {
    localStorage.setItem(
      "cart",
      JSON.stringify(cartItems)
    );
  }, [cartItems]);

  // ==========================================
  // ADD TO CART
  // ==========================================

  const addToCart = (product) => {
    const stock = Number(product.stock ?? 0);

    // No stock
    if (stock <= 0) {
      return {
        success: false,
        message: "This product is out of stock.",
        type: "out-of-stock",
      };
    }

    const existing = cartItems.find(
      (item) => item.id === product.id
    );

    // Product already in cart
    if (existing) {
      if (existing.quantity >= stock) {
        return {
          success: false,
          message: `Only ${stock} item${
            stock > 1 ? "s" : ""
          } available.`,
          type: "stock-limit",
        };
      }

      setCartItems((prev) =>
        prev.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
                stock,
              }
            : item
        )
      );

      return {
        success: true,
        message: "Product added to cart.",
        type: "added",
      };
    }

    // New product
    setCartItems((prev) => [
      ...prev,
      {
        ...product,
        stock,
        quantity: 1,
      },
    ]);

    return {
      success: true,
      message: "Product added to cart.",
      type: "added",
    };
  };

  // ==========================================
  // INCREASE QUANTITY
  // ==========================================

  const increaseQuantity = (id) => {
    const item = cartItems.find(
      (product) => product.id === id
    );

    if (!item) {
      return {
        success: false,
        message: "Product not found.",
      };
    }

    const stock = Number(item.stock ?? 0);

    if (stock <= 0) {
      return {
        success: false,
        message: "Product is out of stock.",
      };
    }

    if (item.quantity >= stock) {
      return {
        success: false,
        message: `Only ${stock} item${
          stock > 1 ? "s" : ""
        } available.`,
      };
    }

    setCartItems((prev) =>
      prev.map((product) =>
        product.id === id
          ? {
              ...product,
              quantity: product.quantity + 1,
            }
          : product
      )
    );

    return {
      success: true,
    };
  };

  // ==========================================
  // DECREASE QUANTITY
  // ==========================================

  const decreaseQuantity = (id) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter(
          (item) => item.quantity > 0
        )
    );
  };

  // ==========================================
  // REMOVE PRODUCT
  // ==========================================

  const removeFromCart = (index) => {
    setCartItems((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  // ==========================================
  // CLEAR CART
  // ==========================================

  const clearCart = () => {
    setCartItems([]);
  };

  // ==========================================
  // CONTEXT
  // ==========================================

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        clearCart,
        increaseQuantity,
        decreaseQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// ==========================================
// HOOK
// ==========================================

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart must be used inside CartProvider"
    );
  }

  return context;
}