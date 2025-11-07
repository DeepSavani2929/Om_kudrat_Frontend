import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import { toast } from "react-toastify";
import axiosInstance from "../../api/axiosInstance.js";

const WishListContext = createContext();

export const WishListProvider = ({ children }) => {
  const [wishListProducts, setWishListProducts] = useState([]);
  const [wishlistUpdated, setWishlistUpdated] = useState(false);
  const [token, setToken] = useState(localStorage.getItem("accessToken"));

  const getWishListProducts = useCallback(async () => {
    if (!token) {
      clearWishlist();
      return;
    }

    try {
      const res = await axiosInstance.get(
        "/wishList/getWishList"
        // {
        //   withCredentials: true,
        //   headers: { Authorization: `Bearer ${token}` },
        // }
      );

      if (res.data.success) {
        setWishListProducts(res.data.data || []);
        localStorage.setItem(
          "wishlistItems",
          JSON.stringify(res.data.data || [])
        );
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.error("Error fetching wishlist:", error);
      toast.error(error.response?.data?.message || error.message);
    }
  }, [token]);

  const refreshWishlist = () => setWishlistUpdated((prev) => !prev);

  const clearWishlist = () => {
    setWishListProducts([]);
    localStorage.removeItem("wishlistItems");
  };

  const removeItemFromWishlist = async (productId) => {
    try {
      const res = await axiosInstance.delete(
        `/wishList/deleteProductFromTheWishList/${productId}`
      );

      if (res.data.success) {
        toast.success(res.data.message);
        getWishListProducts();
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    const storedToken = localStorage.getItem("accessToken");
    setToken(storedToken);
    if (storedToken) {
      getWishListProducts();
    } else {
      clearWishlist();
    }
  }, [token, wishlistUpdated]);

  useEffect(() => {
    const handleLogoutClear = () => {
      clearWishlist();
      window.dispatchEvent(new Event("wishlistCleared"));
    };
    window.addEventListener("clearWishlistOnLogout", handleLogoutClear);
    return () => {
      window.removeEventListener("clearWishlistOnLogout", handleLogoutClear);
    };
  }, []);

  return (
    <WishListContext.Provider
      value={{
        wishListProducts,
        refreshWishlist,
        clearWishlist,
        getWishListProducts,
        removeItemFromWishlist,
      }}
    >
      {children}
    </WishListContext.Provider>
  );
};

export const useWishlist = () => useContext(WishListContext);
