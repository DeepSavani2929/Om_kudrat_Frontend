import React, { useState, useEffect } from "react";
import arrowUp from "../../assets/images/arrow-up.svg";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import { Heart } from "lucide-react";
import { useWishlist } from "../../components/context/wishListContext";
import axiosInstance from "../../api/axiosInstance";

const ProductsChild = ({ product }) => {
  console.log(product)
  const navigate = useNavigate();
  const { refreshWishlist, getWishListProducts, removeItemFromWishlist } =
    useWishlist();

  const [isLiked, setIsLiked] = useState(false);
  const productId = product._id;

  const checkIfInWishlist = async (id) => {
    try {
      const token = localStorage.getItem("accessToken");
      if (!token || !id) return;

      const res = await axiosInstance.get(
        `/wishList/getProductFromTheWishList/${id}`
      );

      setIsLiked(res.data.success);
    } catch {
      setIsLiked(false);
    }
  };

  const handleHeartClick = async (e) => {
    e.stopPropagation();
    try {
      const token = localStorage.getItem("accessToken");
      if (!token) return navigate("/login");

      if (isLiked) {
        await removeItemFromWishlist(productId);
        setIsLiked(false);
        toast.success("Removed from wishlist");
      } else {
        await addProductIntoWishList(productId);
        setIsLiked(true);
      }

      refreshWishlist();
      getWishListProducts();
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const addProductIntoWishList = async (id) => {
    try {
      const token = localStorage.getItem("accessToken");
      if (!token) return navigate("/login");

      const res = await axiosInstance.post(
        `/wishList/addProductIntoWishList/${id}`,
        {}
        // {
        //   withCredentials: true,
        //   headers: { Authorization: `Bearer ${token}` },
        // }
      );

      if (res.data.success) {
        toast.success(res.data.message);
        setIsLiked(true);
        refreshWishlist();
        getWishListProducts();
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (token && productId) {
      checkIfInWishlist(productId);
    } else {
      setIsLiked(false);
    }
  }, [productId]);

  useEffect(() => {
    const handleWishlistClear = () => setIsLiked(false);
    const handleLogoutClear = () => setIsLiked(false);

    window.addEventListener("wishlistCleared", handleWishlistClear);
    window.addEventListener("clearWishlistOnLogout", handleLogoutClear);

    return () => {
      window.removeEventListener("wishlistCleared", handleWishlistClear);
      window.removeEventListener("clearWishlistOnLogout", handleLogoutClear);
    };
  }, []);

  return (
    <div
      className="rounded-lg flex flex-col items-start gap-2 overflow-hidden cursor-pointer duration-300 m-2 bg-white transition-shadow"
      onClick={() => navigate(`/productDetails/${product.productSlug}`)}
    >
      <div className="h-[300px] sm:h-[350px] md:h-[388px] w-full flex items-center justify-center relative">
        <img
          onClick={() => navigate(`/productDetails/${product._id}`)}
          src={`${import.meta.env.VITE_IMG_URL}/${product.image}`}
          alt={product.productName}
          className="h-full w-full object-cover rounded-lg"
        />

        <Heart
          onClick={handleHeartClick}
          className="w-[18px] h-[18px] absolute top-4 right-4 cursor-pointer transition-all duration-300"
          color={isLiked ? "#ef4444" : "#4b4b4b"}
          fill={isLiked ? "#ef4444" : "none"}
        />

        <img
          src={arrowUp}
          className="absolute cursor-pointer bottom-4 right-4 w-6 h-6"
          alt="arrow"
        />
      </div>

      <div className="w-full px-2">
        <h3 className="text-[18px] font-[Poppins] font-medium text-gray-800 mb-1 truncate">
          {product.productName}
        </h3>
        <span className="text-[18px] font-[Poppins] font-medium text-green-600">
          ${product.discountedPrice}
        </span>
      </div>
    </div>
  );
};

export default ProductsChild;
