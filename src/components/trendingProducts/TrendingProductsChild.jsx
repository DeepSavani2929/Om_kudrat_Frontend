import React from "react";
import { useNavigate } from "react-router";

const TrendingProductsChild = ({ product }) => {
  const navigate = useNavigate();

  return (
    <div
      className="flex flex-row  items-center gap-2 sm:gap-3 text-center sm:text-left w-full cursor-pointer"
      onClick={() => navigate(`/productDetails/${product.productSlug}`)}
    >
      <div className=" flex  justify-start ">
        <img
          src={`${import.meta.env.VITE_IMG_URL}/${product.productImage}`}
          alt={product.productName}
          className="object-contain  w-[150px] md:w-[160px] lg:w-[174px] h-[130px] sm:h-[150px] md:h-[160px]"
        />
      </div>

      <div className="flex flex-col font-[Poppins] items-start">
        <p className="font-medium text-[14px] sm:text-[15px] md:text-[18px] text-[#161616] pb-1">
          {product.productName}
        </p>
        <p className="font-regular text-[12px] sm:text-[13px] text-[#BFC2CC] line-through">
          ${product.price}
        </p>
        <p className="font-medium text-[14px] sm:text-[15px] md:text-[18px] text-[#018D43]">
          ${product.discountedPrice}
        </p>
      </div>
    </div>
  );
};

export default TrendingProductsChild;
