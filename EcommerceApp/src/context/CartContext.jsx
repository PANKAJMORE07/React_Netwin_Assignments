import { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {

  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );

  useEffect(() => {

    localStorage.setItem("cart", JSON.stringify(cart));

  }, [cart]);

  const addToCart = (product) => {

    setCart(prev => {

      const exists = prev.find(p => p.id === product.id);

      if (exists) {

        return prev.map(p =>
          p.id === product.id
            ? { ...p, quantity: p.quantity + 1 }
            : p
        );

      }

      return [...prev, { ...product, quantity: 1 }];

    });

  };

  const removeFromCart = (id) => {

    setCart(prev =>
      prev.filter(item => item.id !== id)
    );

  };

  const updateQuantity = (id, qty) => {

    setCart(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, quantity: qty }
          : item
      )
    );

  };

  return (

    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity
      }}
    >

      {children}

    </CartContext.Provider>

  );

};