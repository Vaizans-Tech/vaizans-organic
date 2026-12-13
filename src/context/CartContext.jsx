"use client";
import React, { createContext, useContext, useState, useEffect } from "react";
import toast from "react-hot-toast";

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, variant, quantity, price) => {
    // Support both _id (API) and id (static data)
    const productId = product._id || product.id;

    const cartItem = {
      id: `${productId}-${variant}`,
      productId: productId,
      name: product.name,
      image: product.image,
      variant,
      quantity,
      price,
      total: price * quantity,
      category: product.category,
    };

    // Check if item exists before updating state
    const existingItem = cartItems.find((item) => item.id === cartItem.id);
    const isNewItem = !existingItem;

    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === cartItem.id);

      if (existingItem) {
        // Update quantity if item already exists
        return prevItems.map((item) =>
          item.id === cartItem.id
            ? {
                ...item,
                quantity: item.quantity + quantity,
                total: (item.quantity + quantity) * item.price,
              }
            : item
        );
      } else {
        // Add new item
        return [...prevItems, cartItem];
      }
    });

    // Show toast only once, outside of setState callback
    if (isNewItem) {
      toast.success(`Product added to cart Success`);
    } else {
      toast.success(`Product quantity updated in cart`);
    }
  };

  const removeFromCart = (itemId) => {
    const item = cartItems.find((item) => item.id === itemId);
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== itemId));
    if (item) {
      toast.success(`${item.name} removed from cart`, {
        icon: "🗑️",
      });
    }
  };

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
      return;
    }

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === itemId
          ? {
              ...item,
              quantity: newQuantity,
              total: newQuantity * item.price,
            }
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + item.total, 0);
  };

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalItems,
    getTotalPrice,
    isCartOpen,
    setIsCartOpen,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
