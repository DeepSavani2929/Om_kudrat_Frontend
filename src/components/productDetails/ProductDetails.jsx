import React, { useEffect, useState } from "react";
import product from "../../assets/images/productDetailsImage.png";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import group from "../../assets/images/productDetailsGroup.png";
import pd1 from "../../assets/images/pd1.png";
import pd2 from "../../assets/images/pd2.png";
import { Box, Tab, Tabs } from "@mui/material";
import SellingProducts from "../bestSellingProducts/SellingProducts";
import { Heart } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/wishListContext";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";

import { FreeMode, Navigation, Thumbs } from "swiper/modules";
import axiosInstance from "../../api/axiosInstance";

const ProductDetails = () => {
  const [productDetails, setProductDetails] = useState({});
  const [value, setValue] = useState(0);
  const navigate = useNavigate();
  const [isLiked, setIsLiked] = useState(false);
  const { productId } = useParams();
  const { cartItems, refreshCart } = useCart();
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  const sliderItems = [
    {
      image: `${import.meta.env.VITE_IMG_URL}/${productDetails.image}`,
    },
    {
      image: pd1,
    },
    {
      image: pd2,
    },
  ];

  const { refreshWishlist, getWishListProducts, removeItemFromWishlist } =
    useWishlist();

  useEffect(() => {
    if (productId) {
      getProductDetails();
      checkIfInWishlist(productId);
    }
  }, [cartItems, productId]);

  useEffect(() => {
    if (!productDetails?.id) return;

    const foundInCart = cartItems.find(
      (item) => item.productId === productDetails.id
    );

    setProductDetails((prev) => ({
      ...prev,
      inCart: !!foundInCart,
      quantity: foundInCart ? foundInCart.quantity : 1,
    }));
  }, [cartItems, productDetails?.id]);

  const getProductDetails = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/products/getProduct/${productId}`
      );

      if (res.data.success) {
        const data = Array.isArray(res.data.data)
          ? res.data.data[0]
          : res.data.data;

        const normalizedData = {
          ...data,
          id: data._id || data.productId,
        };

        const foundInCart = cartItems.find(
          (item) => item.productId == normalizedData.id
        );

        console.log(foundInCart);

        setProductDetails({
          ...normalizedData,
          inCart: !!foundInCart,
          quantity: foundInCart ? foundInCart.quantity : 1,
        });
      } else {
        toast.error(res.data.message || "Failed to load product details");
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const addToCart = async (productId) => {
    try {
      const res = await axiosInstance.post(
        `/cart/addIntoTheCart/${productId}`,
        {}
      );

      if (res.data.success) {
        toast.success(res.data.message);
        refreshCart();
        setProductDetails((prev) => ({
          ...prev,
          inCart: true,
          quantity: 1,
        }));
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const incrementQty = async (productId) => {
    try {
      const res = await axiosInstance.put(
        `/cart/incrementQuantity/${productId}`,
        {}
      );

      if (res.data.success) {
        refreshCart();
        toast.success(res.data.message);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const decrementQty = async (productId) => {
    try {
      const res = await axiosInstance.put(
        `/cart/decrementQuantity/${productId}`,
        {}
      );

      if (res.data.success) {
        refreshCart();
        toast.success(res.data.message);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const addProductIntoTheWishList = async (productId) => {
    try {
      const token = localStorage.getItem("accessToken");

      if (!token) {
        navigate("/login");
        return;
      }

      const res = await axiosInstance.post(
        `/wishList/addProductIntoWishList/${productId}`,
        {}
      );

      if (res.data.success) {
        toast.success(res.data.message);
        setIsLiked(true);
        await refreshWishlist();
        await getWishListProducts();
        await checkIfInWishlist();
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const checkIfInWishlist = async (productId) => {
    try {
      const token = localStorage.getItem("accessToken");
      if (!token || !productId) return;

      const res = await axiosInstance.get(
        `/wishList/getProductFromTheWishList/${productId}`
      );

      setIsLiked(res.data.success);
    } catch (error) {
      console.error("Error checking wishlist:", error.message);
    }
  };

  const handleAddToWishList = async () => {
    try {
      if (isLiked) {
        await removeItemFromWishlist(productId);
        setIsLiked(false);
      } else {
        await addProductIntoTheWishList(productId);
        setIsLiked(true);
      }

      refreshWishlist();
      getWishListProducts();
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  return (
    <>
      <div className="w-full">
        <div className="w-[80%] mx-auto pt-[80px] md:pt-[100px]">
          <div className="relative">
            <img
              src={product}
              className="h-[350px] w-full object-center rounded-2xl object-cover"
              alt=""
            />
            <div className="flex flex-col gap-1 absolute top-66 bg-white pe-5 rounded-tr-2xl">
              <h2 className="font-belfast font-semibold text-[40px]">
                Products
              </h2>
              <p className="text-[#404040] font-[Poppins] text-[16px] leading-[140%]">
                <span>Home</span> <span>&gt;</span> <span>Products</span>
              </p>
            </div>
          </div>

          <div className="mt-[80px]">
            <div className="flex flex-col lg:flex-row lg:gap-18 lg:items-stretch">
              {/* LEFT SIDE - IMAGE SWIPER */}
              <div className="w-full lg:w-[50%] flex items-stretch">
                <Swiper
                  style={{
                    "--swiper-navigation-color": "#fff",
                    "--swiper-pagination-color": "#fff",
                  }}
                  spaceBetween={10}
                  navigation={true}
                  thumbs={{ swiper: thumbsSwiper }}
                  modules={[FreeMode, Thumbs]}
                  className="mySwiper2 w-full h-full"
                >
                  {sliderItems.map((item, index) => (
                    <SwiperSlide key={index}>
                      <div className="w-full h-full">
                        <img
                          src={item.image}
                          alt={`slide-${index}`}
                          className="
                  w-full 
                  h-full
                  min-h-[280px] sm:min-h-[350px] md:min-h-[480px] lg:min-h-[560px] xl:h-[600px]
                  object-cover
                  rounded-2xl
                "
                        />
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>

              <div className="w-full lg:w-[50%] pt-5 md:pt-[35px]  lg:pt-0 flex flex-col justify-between xl:">
                <div>
                  <div className="flex flex-col gap-2">
                    <h2 className="font-belfast font-semibold text-[28px] lg:text-[36px] xl:text-[40px] text-[#161616]">
                      {productDetails.productName}
                    </h2>

                    <div className="flex items-center gap-3 font-[Poppins] pb-1">
                      <p className="font-[Poppins] font-semibold text-[34px] lg:text-[38px] text-[#018D43]">
                        ${productDetails.discountedPrice}
                      </p>
                      <p className="font-[Poppins] font-regular text-base line-through text-[#BFC2CC] pt-3 md:pt-4">
                        ${productDetails.price}
                      </p>
                    </div>

                    <p className="text-justify font-[Poppins] pb-2 font-regular text-[14px] leading-[140%] text-[#404040]">
                      Add an extra dose of style with this raw look henley
                      t-shirt from the <br />
                      house of Tinted. Team this T-shirt with distressed jeans
                      and leather <br />
                      sandals for a relaxed and...
                    </p>

                    <hr className="text-[#D9D9D980] opacity-50 pb-2" />
                  </div>

                  <div className="flex flex-col font-[Poppins] gap-5 pt-3">
                    <div className="flex">
                      {productDetails.inCart && (
                        <button className="flex items-center gap-7 border justify-between border-[#EFEFEF] px-6 py-3 rounded-full bg-[#EFEFEF]">
                          <i
                            className="fa-solid fa-minus w-[26px] h-[26px] cursor-pointer pt-1.5 text-[#018D43]"
                            onClick={() => decrementQty(productDetails.id)}
                          ></i>
                          <p className="font-[Poppins] font-semibold text-[22px] leading-[140%]">
                            {productDetails.quantity}
                          </p>
                          <i
                            className="fa-solid fa-plus cursor-pointer w-[26px] h-[26px] pt-1.5 text-[#018D43]"
                            onClick={() => incrementQty(productDetails.id)}
                          ></i>
                        </button>
                      )}

                      <button
                        onClick={() => addToCart(productDetails.id)}
                        disabled={productDetails.inCart}
                        className={`px-8 py-3 lg:py-4 rounded-full font-medium text-white transition-all duration-300 ${
                          productDetails.inCart
                            ? "bg-[#018D43] hover:bg-[#016a34] cursor-not-allowed"
                            : "bg-[#018D43] hover:bg-[#016a34] cursor-pointer"
                        }`}
                      >
                        Add to Cart
                      </button>
                    </div>

                    <div className="flex items-center gap-3 font-[Poppins]">
                      <button
                        className="flex items-center cursor-pointer justify-between w-[220px] border border-[#BFC2CC] rounded-full px-5 py-3"
                        onClick={() => handleAddToWishList(productDetails.id)}
                      >
                        <p className="text-[#404040] font-regular text-base">
                          Add to wishlist
                        </p>
                        <Heart
                          className="w-[18px] h-[18px] cursor-pointer transition-all duration-300"
                          color={isLiked ? "#ef4444" : "#018D43"}
                          fill={isLiked ? "#ef4444" : "none"}
                        />
                      </button>

                      <div>
                        <img src={group} alt="" />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center font-[Poppins] gap-3 mt-7">
                    <p className="font-semibold text-[14px] leading-[140%] text-[#161616]">
                      Category
                    </p>
                    <p className="font-regular text-[14px] leading-[140%] text-[#404040]">
                      {productDetails.categoryName}
                    </p>
                  </div>
                </div>

                <div className="flex gap-6 flex-wrap items-center  justify-start mt-[26px] lg:mt-[14px]">
                  <Swiper
                    onSwiper={setThumbsSwiper}
                    spaceBetween={10}
                    freeMode={true}
                    watchSlidesProgress={true}
                    modules={[FreeMode, Thumbs]}
                    breakpoints={{
                      320: { slidesPerView: 2 },
                      375: { slidesPerView: 2 },
                      425: { slidesPerView: 3 },
                      640: { slidesPerView: 3 },
                      768: { slidesPerView: 3 },
                      1024: { slidesPerView: 3 },
                    }}
                    className="mySwiper m-0"
                  >
                    {sliderItems.map((item, index) => (
                      <SwiperSlide
                        key={index}
                        className="!w-[100px] !h-[100px] sm:!w-[110px] sm:!h-[110px]"
                      >
                        <img
                          src={item.image}
                          alt={`thumb-${index}`}
                          className="rounded-xl object-cover w-full h-full"
                        />
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-[80px] border border-[#BFC2CC] rounded-3xl overflow-hidden shadow-sm">
            <Box
              sx={{
                bgcolor: "black",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                borderBottom: "1px solid #66BC46",
                overflowX: "auto",
                "&::-webkit-scrollbar": { display: "none" },
              }}
            >
              <Tabs
                className="!font-belfast flex items-center  !gap-5 min-w-max "
                value={value}
                onChange={handleChange}
                textColor="#66BC46"
                variant="scrollable"
                scrollButtons={false}
                TabIndicatorProps={{
                  style: {
                    backgroundColor: "#68C200",
                    height: "3px",
                  },
                }}
              >
                <Tab
                  label="Description"
                  className={
                    value === 0
                      ? "!text-[#68C200] !font-semibold"
                      : "!text-[#FFFFFF] !font-regular "
                  }
                  sx={{
                    fontFamily: "BelfastGrotesk",
                    textTransform: "none",
                    fontSize: {
                      xs: "14px",
                      sm: "15px",
                      md: "16px",
                      lg: "18px",
                    },
                    px: { xs: 1.5, sm: 2, md: 3 },
                    pb: 2.5,
                    whiteSpace: "nowrap",
                  }}
                />
                <Tab
                  label="Additional Information"
                  className={
                    value === 1
                      ? "!text-[#68C200] !font-semibold"
                      : "!text-[#FFFFFF] !font-regular"
                  }
                  sx={{
                    fontFamily: "BelfastGrotesk",
                    textTransform: "none",
                    fontSize: {
                      xs: "14px",
                      sm: "15px",
                      md: "16px",
                      lg: "18px",
                    },
                    px: { xs: 1.5, sm: 2, md: 3 },
                    pb: 2.5,
                    whiteSpace: "nowrap",
                  }}
                />
                <Tab
                  label="Review"
                  className={
                    value === 2
                      ? "!text-[#68C200] !font-semibold"
                      : "!text-[#FFFFFF] !font-regular"
                  }
                  sx={{
                    fontFamily: "BelfastGrotesk",
                    textTransform: "none",
                    fontSize: {
                      xs: "14px",
                      sm: "15px",
                      md: "16px",
                      lg: "18px",
                    },
                    px: { xs: 1.5, sm: 2, md: 3 },
                    pb: 2.5,
                    whiteSpace: "nowrap",
                  }}
                />
              </Tabs>
            </Box>

            <div className="bg-[#F5F5F5] px-6 py-6 sm:px-8 md:px-10 lg:px-12">
              {value === 0 && (
                <div className="space-y-4">
                  <ul className="list-disc pl-5 space-y-6 font-[Poppins] text-[#000000] text-sm sm:text-base md:text-lg leading-relaxed">
                    <li>
                      Add an extra dose of style with this raw look henley
                      t-shirt from the house of Tinted. Team this T-shirt with
                      distressed jeans and leather sandals for a relaxed and
                      cool look. Lorem Ipsum is simply dummy text of the
                      printing and typesetting industry.
                    </li>
                    <li>
                      Lorem Ipsum has been the industry's standard dummy text
                      ever since the 1500s.Lorem Ipsum has been the industry's
                      standard dummy text ever since the 1500s, but also the
                      leap into electronic typesetting, remaining essentially
                      unchanged. It was popularised in the 1960s with the
                      release, and more recently with desktop publishing
                      software like Aldus PageMaker including versions of Lorem
                      Ipsum.
                    </li>
                    <li>
                      Lorem Ipsum is simply dummy text of the printing and
                      typesetting industry. Lorem Ipsum has been the industry's
                      standard dummy text ever since the 1500s, when an unknown
                      printer took a galley of type and scrambled it to make a
                      type specimen book.
                    </li>
                    <li>
                      It has survived not only five centuries, but also the leap
                      into electronic typesetting, remaining essentially
                      unchanged. It was popularised in the 1960s with the
                      release of Letraset sheets containing Lorem Ipsum
                      passages, and more recently with desktop publishing
                      software like Aldus PageMaker including versions of Lorem
                      Ipsum.
                    </li>
                  </ul>
                </div>
              )}

              {value === 1 && (
                <div className="text-gray-700 space-y-3 text-sm sm:text-base md:text-lg">
                  <p>
                    <strong>Fabric:</strong> 100% Cotton
                  </p>
                  <p>
                    <strong>Fit Type:</strong> Regular Fit
                  </p>
                  <p>
                    <strong>Wash Care:</strong> Machine wash cold with like
                    colors.
                  </p>
                  <p>
                    <strong>Country of Origin:</strong> India
                  </p>
                </div>
              )}

              {value === 2 && (
                <div className="text-gray-700 text-sm sm:text-base md:text-lg">
                  <h3 className="text-lg sm:text-xl font-semibold mb-3">
                    Customer Reviews
                  </h3>
                  <div className="space-y-4">
                    <div className="p-4 sm:p-5 border border-gray-200 rounded-lg">
                      <p className="font-semibold text-green-600 text-sm sm:text-base">
                        John Doe
                      </p>
                      <p className="text-xs sm:text-sm text-gray-500"></p>
                      <p className="mt-2 text-sm sm:text-base">
                        Great product! Fits well and the material is
                        comfortable.
                      </p>
                    </div>
                    <div className="p-4 sm:p-5 border border-gray-200 rounded-lg">
                      <p className="font-semibold text-green-600 text-sm sm:text-base">
                        Jane Smith
                      </p>
                      <p className="text-xs sm:text-sm text-gray-500"></p>
                      <p className="mt-2 text-sm sm:text-base">
                        Loved the quality. Would definitely recommend!
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-[80px] ">
        <SellingProducts />
      </div>
    </>
  );
};

export default ProductDetails;
