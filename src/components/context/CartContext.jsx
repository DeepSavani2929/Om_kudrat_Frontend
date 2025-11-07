import React, { createContext, useContext, useState, useEffect } from "react";

import axiosInstance from "../../api/axiosInstance.js";
import { toast } from "react-toastify";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [cartUpdated, setCartUpdated] = useState(false);
  const [token, setToken] = useState(localStorage.getItem("accessToken"));

  const getCartItems = async () => {
    if (!token) {
      clearCart();
      return;
    }

    try {
      const res = await axiosInstance.get(
        "/cart/getAllProductsAvailableInCart"
        // {
        //   withCredentials: true,
        //   headers: { Authorization: `Bearer ${token}` },
        // }
      );
      if (res.data.success) {
        setCartItems(res.data.data);
        console.log(res.data.data)
      }
    } catch (error) {
      console.error("Error fetching cart items:", error);
      toast.error(error.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    const storedToken = localStorage.getItem("accessToken");
    setToken(storedToken);
    if (storedToken) {
      getCartItems();
    } else {
      clearCart();
    }
  }, [token, cartUpdated]);

  const refreshCart = () => setCartUpdated((prev) => !prev);
  const clearCart = () => setCartItems([]);

  useEffect(() => {
    const handleLogoutClear = () => clearCart();
    window.addEventListener("clearCartOnLogout", handleLogoutClear);
    return () => {
      window.removeEventListener("clearCartOnLogout", handleLogoutClear);
    };
  }, []);

  return (
    <CartContext.Provider
      value={{ cartItems, refreshCart, clearCart, getCartItems }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
