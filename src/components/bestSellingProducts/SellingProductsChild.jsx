import React, { useState, useEffect } from "react";
import arrowUp from "../../assets/images/arrow-up.svg";
import { useNavigate } from "react-router";
import { Heart } from "lucide-react";
import { toast } from "react-toastify";
import { useWishlist } from "../../components/context/wishListContext";
import axiosInstance from "../../api/axiosInstance";

const SellingProductsChild = ({ product }) => {
  const navigate = useNavigate();
  const { refreshWishlist, getWishListProducts, removeItemFromWishlist } =
    useWishlist();

  const [isLiked, setIsLiked] = useState(false);
  const productId = product._id;

  useEffect(() => {
    if (productId) checkIfInWishlist(productId);
  }, [productId]);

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

  const addProductIntoWishList = async (id) => {
    try {
      const token = localStorage.getItem("accessToken");
      if (!token) return navigate("/login");

      const res = await axiosInstance.post(
        `/wishList/addProductIntoWishList/${id}`,
        {}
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

  const handleHeartClick = async (e) => {
    e.stopPropagation();
    try {
      if (isLiked) {
        await removeItemFromWishlist(productId);
        setIsLiked(false);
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

  return (
    <div
      className="flex flex-col items-center transition-all duration-300 font-[Poppins] cursor-pointer"
      onClick={() => navigate(`/productDetails/${product._id}`)}
    >
      <div className="relative w-full h-[140px] sm:h-[160px] md:h-[180px] lg:h-[180px]   rounded-2xl overflow-hidden bg-[#F8F8F8] flex items-center justify-center">
        <img
          src={`${import.meta.env.VITE_IMG_URL}/${product.image}`}
          alt={product.productName}
          className="object-contain w-[120px] sm:w-[140px] md:w-[160px] lg:w-[160px] h-[120px] sm:h-[140px] md:h-[160px] lg:h-[160px]"
        />

        <Heart
          onClick={handleHeartClick}
          className="w-[18px] h-[18px] absolute top-4 right-4 cursor-pointer transition-all duration-300"
          color={isLiked ? "#ef4444" : "#4b4b4b"}
          fill={isLiked ? "#ef4444" : "none"}
        />
      </div>

      <div className="flex flex-col w-full mt-2 sm:mt-3 md:mt-3 lg:mt-3 px-1 sm:px-2">
        <div className="flex justify-between items-center">
          <p className="text-[#161616] text-[18px] sm:text-[16px] font-[Poppins] md:text-[18px] font-medium">
            {product.productName}
          </p>
          <img
            src={arrowUp}
            alt="arrow"
            className="w-6 h-6 cursor-pointer"
            onClick={() => navigate(`/productDetails/${productId}`)}
          />
        </div>
        <p className="text-[#018D43] text-[14px] sm:text-[16px] md:text-[18px] font-medium mt-1">
          ${product.discountedPrice}
        </p>
      </div>
    </div>
  );
};

export default SellingProductsChild;
