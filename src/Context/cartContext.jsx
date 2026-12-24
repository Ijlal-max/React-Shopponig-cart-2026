import React, { createContext, useContext, useState } from "react";
import { initialProducts } from "../Data/product";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [products] = useState(initialProducts);
  const [cart, setCart] = useState([]);

  // Add product to cart
  const addToCart = (product) => {
    if (!product) return;

    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // Remove product or decrease quantity
  const removeFromCart = (id, removeAll = false) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.id === id) {
            if (removeAll || item.quantity === 1) {
              return null;
            }

            return {
              ...item,
              quantity: item.quantity - 1,
            };
          }

          return item;
        })
        .filter(Boolean);
    });
  };

  // Clear entire cart
  const clearCart = () => {
    setCart([]);
  };

  // Calculate cart count
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Calculate cart total
  const cartTotal = cart.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        products,
        cart,
        cartCount,
        cartTotal,
        addToCart,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);