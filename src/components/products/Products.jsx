import React, { useState, useEffect } from "react";
import ProductsChild from "./ProductsChild";
import star from "../../assets/images/star.png";
import { toast } from "react-toastify";
import axios from "axios";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    getCategoryBasedProducts("All");
    getCategories();
  }, []);

  const getCategoryBasedProducts = async (categoryName = "All") => {
    try {
      const res = await axios.get(
        `${
          import.meta.env.VITE_API_URL
        }/products/getProductsBasedOnCategory?catName=${categoryName}`
      );

      if (res.data.success) {
        setProducts(res.data.data || []);
        setActiveCategory(categoryName);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const getCategories = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/categories/getFirstTwoCategories`
      );

      if (res.data.success) {
        setCategories(res.data.data || []);
        console.log(res.data.data);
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
        <div className="flex flex-col sm:items-center gap-4">
          <button className="flex gap-2 items-center text-xs py-1 px-3 border border-[#BFC2CC] rounded-full self-start">
            <img src={star} alt="" />
            <p className="font-[Poppins] cursor-pointer">Newly Made</p>
          </button>

          <div className="flex flex-col sm:flex-row gap-4 justify-between w-full sm:items-center mb-6">
            <div>
              <h2 className="font-belfast text-[28px] sm:text-[32px] md:text-[34px] text-[#161616] font-semibold leading-[130%]">
                Our New Products
              </h2>
            </div>

            <div className="flex items-center ">
              {["All", ...categories.map((cat) => cat.name)].map((category) => (
                <button
                  key={category}
                  className={`font-[Poppins] px-6 py-2 rounded-full border border-[#BFC2CC] cursor-pointer transition-all duration-200 
      ${
        activeCategory === category
          ? "bg-[#018D43] text-white"
          : "bg-transparent text-[#018D43]"
      }`}
                  onClick={() => getCategoryBasedProducts(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-4">
          {products.map((product, index) => (
            <ProductsChild key={index} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;
