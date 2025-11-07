import React, { useState, useEffect } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import star2 from "../../assets/images/star2.png";
import { ArrowRight } from "lucide-react";
import SellingProductsChild from "./SellingProductsChild";
import axios from "axios";
import { toast } from "react-toastify";

const SellingProducts = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    sellingProducts();
  }, []);

  const [products, setProducts] = useState([]);

  const sellingProducts = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/products/getBestSellingProducts`
      );

      if (res.data.success) {
        setProducts(res.data.data || []);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="w-full">
      <div className="w-[80%] mx-auto">
        <div className="flex-1 flex-col pb-[40px] px-2">
          {location.pathname === "/" && (
            <button className="flex gap-2 items-center text-xs py-1 px-3 border border-[#BFC2CC] rounded-full">
              <span>
                <img src={star2} className="!text-[#018D43]" alt="star" />
              </span>
              <p className="font-[Poppins] cursor-pointer">Best Sellers</p>
            </button>
          )}

          <div className="flex flex-col lg:flex-row gap-4 justify-between">
            <h2 className="text-[36px] text-[#161616] font-belfast font-semibold leading-[130%]">
              Our Best Selling Products
            </h2>
            <button
              className="font-[Poppins] w-[180px] md:w-[220px] border border-[#BFC2CC] lg:w-[212px] rounded-full flex items-center cursor-pointer justify-between px-4 md:px-5 py-3 md:py-3 font-regular text-sm"
              onClick={() => navigate("/products")}
            >
              <p>View All Products</p>
              <ArrowRight className="w-5 h-5 text-[#161616]" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6 md:gap-8">
          {products.map((product, index) => (
            <SellingProductsChild key={index} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SellingProducts;
