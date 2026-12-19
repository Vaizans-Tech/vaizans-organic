"use client";
import React, { createContext, useContext, useState, useEffect } from "react";
import toast from "react-hot-toast";
import { deliveryCharge } from "@/lib/delivery";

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
  // "inside" or "outside" Dhaka, picked in the cart; the order form
  // replaces it with the district the customer types
  const [deliveryZone, setDeliveryZone] = useState("inside");
  // Product whose weight picker is open (cards with several weights)
  const [pickerProduct, setPickerProduct] = useState(null);
  const [loaded, setLoaded] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("cart");
      if (savedCart) setCartItems(JSON.parse(savedCart));
      const savedZone = localStorage.getItem("deliveryZone");
      if (savedZone === "inside" || savedZone === "outside") setDeliveryZone(savedZone);
    } catch {
      // Private mode or bad data: start with an empty cart
    }
    setLoaded(true);
  }, []);

  // Save cart to localStorage whenever it changes (after the first load)
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem("cart", JSON.stringify(cartItems));
      localStorage.setItem("deliveryZone", deliveryZone);
    } catch {
      // Storage full or blocked
    }
  }, [cartItems, deliveryZone, loaded]);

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

    const isNewItem = !cartItems.some((item) => item.id === cartItem.id);

    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === cartItem.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === cartItem.id
            ? {
                ...item,
                quantity: item.quantity + quantity,
                total: (item.quantity + quantity) * item.price,
              }
            : item
        );
      }
      return [...prevItems, cartItem];
    });

    toast.success(
      isNewItem
        ? `${product.name} (${variant}) কার্টে যোগ হয়েছে`
        : `কার্টে ${product.name} এর পরিমাণ বাড়ানো হয়েছে`
    );
  };

  const removeFromCart = (itemId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== itemId));
  };

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === itemId
          ? { ...item, quantity: newQuantity, total: newQuantity * item.price }
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getTotalItems = () =>
    cartItems.reduce((total, item) => total + item.quantity, 0);

  // Products only, without delivery
  const getTotalPrice = () =>
    cartItems.reduce((total, item) => total + item.total, 0);

  const getDeliveryCharge = (zone = deliveryZone) =>
    deliveryCharge(getTotalPrice(), zone);

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalItems,
    getTotalPrice,
    getDeliveryCharge,
    deliveryZone,
    setDeliveryZone,
    isCartOpen,
    setIsCartOpen,
    pickerProduct,
    openPicker: setPickerProduct,
    closePicker: () => setPickerProduct(null),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
