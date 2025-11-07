import React, { useState, useEffect } from "react";

import trending5 from "../../assets/images/trending5.png";
import star from "../../assets/images/star.png";
import TrendingProductsChild from "./TrendingProductsChild";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom"

const TrendingProducts = () => {
  const [products, setProducts] = useState([]);
   const [isDealOfTheWeekProduct, setIsDealOfTheWeekProduct] = useState({});
   const navigate = useNavigate()

  useEffect(() => {
    trendingProducts();
    getDealOfTheWeekProduct()
  }, []);

  const trendingProducts = async () => {
    try {
      console.log("fddd");
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/products/getTrendingProducts`
      );
      
      if (res.data.success) {
        console.log(res.data.data );
        setProducts(res.data.data || []);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

    const getDealOfTheWeekProduct = async () => {
    try {

      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/products/getDealOfTheWeekProduct`
      );
      
      if (res.data.success) {
        console.log(res.data.data );
        setIsDealOfTheWeekProduct(res.data.data || {});
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="w-full pt-[80px] md:pt-[130px]">
      <div className="w-[80%] mx-auto">
        <div className="grid grid-cols-1 xl:grid-cols-[2.5fr_1.5fr] gap-10 md:gap-12 lg:gap-14">
          <div className="flex flex-col gap-8 sm:gap-10">
            <div>
              <button className="flex gap-2 items-center text-xs sm:text-sm py-1 px-3 border border-[#BFC2CC] rounded-full mb-2">
                <span>
                  <img src={star} alt="star" className="w-3 sm:w-4" />
                </span>
                <p className="font-[Poppins] cursor-pointer">Recently Add</p>
              </button>

              <h2 className="font-belfast font-semibold text-[26px] sm:text-[30px] md:text-[34px] lg:text-[36px] leading-[130%]">
                Trending Products
              </h2>
            </div>

            <div className="grid grid-cols-1  md:grid-cols-2  gap-6 sm:gap-7">
              {products.map((product, index) => {
                return <TrendingProductsChild key={index} product={product} />;
              })}
            </div>
          </div>

          <div className="flex flex-col items-center py-4 sm:py-6 lg:px-5 xl:px-3 bg-[#018D43] border border-[#018D43] rounded-2xl cursor-pointer" onClick={() => navigate(`/productDetails/${isDealOfTheWeekProduct._id}`)}>
            <div>
              <p className="font-belfast font-semibol text-[16px] sm:text-[18px] md:text-[20px] lg:text-[22px] text-[#FFFFFF] leading-[130%] text-center">
                Deal Of The Week
              </p>
            </div>

            <div className="h-[200px] sm:h-[220px] md:h-[250px] lg:h-[280px] w-[220px] sm:w-[260px] md:w-[280px] lg:w-[300px]">
              <img
                src={`${import.meta.env.VITE_IMG_URL}/${isDealOfTheWeekProduct.image}`}
                alt="trendingProduct"
                className="h-full rounded-2xl w-full object-contain"
              />
            </div>

            <div className="flex flex-col gap-3 sm:gap-4 items-center font-[Poppins]">
              <div className="flex flex-col items-center font-[Poppins]">
                <p className="pb-1 font-medium text-sm sm:text-base text-[#FFFFFF]">
                  {isDealOfTheWeekProduct.productName}
                </p>
                <p className="font-regular font-[Poppins] text-[12px] sm:text-sm text-[#BFC2CC] line-through">
                  ${isDealOfTheWeekProduct.price}
                </p>
                <p className="font-medium font-[Poppins] text-[18px] sm:text-base text-[#FFFFFF]">
                  ${isDealOfTheWeekProduct.discountedPrice}
                </p>
              </div>

              <div>
                <button className="font-medium font-[Poppins] text-sm sm:text-base text-[#161616] bg-[#FFFFFF] border border-[#FFFFFF] rounded-full cursor-pointer px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3">
                  Discover Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrendingProducts;
