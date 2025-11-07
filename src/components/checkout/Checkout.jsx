import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import checkoutimg from "../../assets/images/checkoutimg.png";
import axiosInstance from "../../api/axiosInstance";

const Checkout = () => {
  const [cartItems, setCartItems] = useState([]);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    streetAddress: "",
    apartment: "",
    city: "",
    country: "",
    postcode: "",
    notes: "",
  });
  const [errors, setErrors] = useState({});
  const [couponCode, setCouponCode] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    getCartItems();
  }, []);

  const getCartItems = async () => {
    try {
      const res = await axiosInstance.get(
        "/cart/getAllProductsAvailableInCart"
      );

      if (res.data.success) {
        setCartItems(res.data.data);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.error("Error fetching cart items:", error);
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const validateForm = () => {
    let errorObj = {};

    if (!formData.firstName.trim())
      errorObj.firstName = "First name is required";
    if (!formData.lastName.trim()) errorObj.lastName = "Last name is required";
    if (!formData.phone.trim()) {
      errorObj.phone = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(formData.phone)) {
      errorObj.phone = "Phone number must be exactly 10 digits";
    }

    if (!formData.email.trim()) errorObj.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      errorObj.email = "Enter a valid email address";

    if (!formData.streetAddress.trim())
      errorObj.streetAddress = "Street address is required";
    if (!formData.apartment.trim())
      errorObj.apartment = "Apartment name is required";
    if (!formData.city.trim()) errorObj.city = "City is required";
    if (!formData.country.trim()) errorObj.country = "Country is required";
    if (!formData.postcode.trim()) errorObj.postcode = "Postcode is required";

    setErrors(errorObj);
    return Object.keys(errorObj).length === 0;
  };

  const handlePlaceOrder = () => {
    if (validateForm()) {
      navigate("/placeOrder", {
        state: {
          cartItems,
          billingData: formData,
          totalPrice: total,
        },
      });
    } else {
      toast.error("Please correct the highlighted errors before continuing");
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const handleApplyCoupon = () => {
    if (couponCode.trim() === "") {
      toast.error("Please enter a coupon code");
      return;
    }
    toast.success(`Coupon "${couponCode}" applied successfully`);
    setCouponCode("");
  };

  const subTotal = cartItems.reduce(
    (acc, item) => acc + item.discountedPrice * item.quantity,
    0
  );

  const total = subTotal + 32.12 + 32.12;

  return (
    <>
      <div className="w-full">
        <div className="w-[80%] mx-auto pt-[80px] md:pt-[100px]">
          <div className="relative">
            <img
              src={checkoutimg}
              className="h-[350px] w-full object-center rounded-2xl object-cover"
              alt=""
            />
            <div className="flex flex-col gap-1 absolute top-66 bg-white pe-5 rounded-tr-2xl">
              <h2 className="font-belfast font-semibold text-[40px]">
                Checkout
              </h2>
              <p className="text-[#404040] font-[Poppins] text-[16px] leading-[140%]">
                <span>Home</span> <span>&gt;</span> <span>cart</span>{" "}
                <span>&gt;</span> <span>checkout</span>
              </p>
            </div>
          </div>

          <div className="pt-[80px] sm:pt-[100px] grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 px-4 sm:px-6 md:px-8">
            <div>
              <p className="pb-4 font-belfast font-semibold text-xl sm:text-2xl text-[#161616]">
                Delivery
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 font-[Poppins]">
                <div>
                  <div className="mb-5 sm:mb-6">
                    <label className="font-belfast font-semibold text-sm text-[#161616]">
                      First name *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="Enter first name"
                      className="border border-[#BFC2CC] rounded-lg w-full py-2 ps-3 text-xs font-medium text-black outline-none"
                    />
                    {errors.firstName && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.firstName}
                      </p>
                    )}
                  </div>

                  <div className="mb-5 sm:mb-6">
                    <label className="font-belfast font-semibold text-sm text-[#161616]">
                      Phone number *
                    </label>
                    <input
                      type="text"
                      name="phone"
                      value={formData.phone}
                      onChange={(e) => {
                        const value = e.target.value.replace(/\D/g, "");
                        if (value.length <= 10) {
                          setFormData((prev) => ({ ...prev, phone: value }));
                          setErrors((prev) => ({ ...prev, phone: "" }));
                        }
                      }}
                      placeholder="Enter number"
                      className="border border-[#BFC2CC] rounded-lg w-full py-2 ps-3 text-xs text-black outline-none"
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="mb-5 sm:mb-6">
                    <label className="font-belfast font-semibold text-sm text-[#161616]">
                      Street Address *
                    </label>
                    <input
                      type="text"
                      name="streetAddress"
                      value={formData.streetAddress}
                      onChange={handleChange}
                      placeholder="House number and street name"
                      className="border border-[#BFC2CC] rounded-lg w-full py-2 ps-3 text-xs text-black outline-none"
                    />
                    {errors.streetAddress && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.streetAddress}
                      </p>
                    )}
                  </div>

                  <div className="mb-5 sm:mb-6">
                    <label className="font-belfast font-semibold text-sm text-[#161616]">
                      Town / City *
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="Enter city"
                      className="border border-[#BFC2CC] rounded-lg w-full py-2 ps-3 text-xs text-black outline-none"
                    />
                    {errors.city && (
                      <p className="text-red-500 text-xs mt-1">{errors.city}</p>
                    )}
                  </div>

                  <div className="mb-5 sm:mb-6">
                    <label className="font-belfast font-semibold text-sm text-[#161616]">
                      Country *
                    </label>
                    <input
                      type="text"
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      placeholder="Enter country"
                      className="border border-[#BFC2CC] rounded-lg w-full py-2 ps-3 text-xs text-black outline-none"
                    />
                    {errors.country && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.country}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <div className="mb-5 sm:mb-6">
                    <label className="font-belfast font-semibold text-sm text-[#161616]">
                      Last name *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Enter last name"
                      className="border border-[#BFC2CC] rounded-lg w-full py-2 ps-3 text-xs text-black outline-none"
                    />
                    {errors.lastName && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.lastName}
                      </p>
                    )}
                  </div>

                  <div className="mb-8 sm:mb-12">
                    <label className="font-belfast font-semibold text-sm text-[#161616]">
                      Email address*
                    </label>
                    <input
                      type="text"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter email"
                      className="border border-[#BFC2CC] rounded-lg w-full py-2 ps-3 text-xs text-black outline-none"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="mb-5 sm:mb-6">
                    <input
                      type="text"
                      name="apartment"
                      value={formData.apartment}
                      onChange={handleChange}
                      placeholder="Apartment, suits, etc..."
                      className="border border-[#BFC2CC] rounded-lg w-full py-2 ps-3 text-xs text-black outline-none"
                    />
                    {errors.apartment && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.apartment}
                      </p>
                    )}
                  </div>

                  <div className="mb-5 sm:mb-6">
                    <label className="font-belfast font-semibold text-sm text-[#161616]">
                      Postcode *
                    </label>
                    <input
                      type="text"
                      name="postcode"
                      value={formData.postcode}
                      onChange={handleChange}
                      placeholder="Enter code"
                      className="border border-[#BFC2CC] rounded-lg w-full py-2 ps-3 text-xs text-black outline-none"
                    />
                    {errors.postcode && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.postcode}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-4 sm:mt-8">
                <p className="font-belfast font-semibold text-xl sm:text-2xl text-[#161616] pt-2 pb-3 sm:pb-4">
                  Additional Information
                </p>
                <div>
                  <p className="font-belfast font-semibold text-sm text-[#161616] pb-2">
                    Other Notes
                  </p>
                  <textarea
                    rows={5}
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="Notes about your order, e.g. special note for delivery."
                    className="w-full border border-[#BFC2CC] text-black outline-none pt-3 ps-3 mb-4 font-[Poppins] text-xs resize-none rounded-lg"
                  ></textarea>
                </div>
              </div>
            </div>

            <div className="mt-8 lg:mt-0">
              <p className="pb-4 font-belfast font-semibold text-xl sm:text-2xl text-[#161616]">
                Your Order
              </p>

              <div className="flex justify-between text-sm sm:text-base font-[Poppins] text-[#404040] pb-1.5">
                <p>Products</p>
                <p>Sub Total</p>
              </div>
              <hr className="border border-[#D9D9D980] h-[0.5px] mb-6 sm:mb-8" />

              <div className="flex flex-col gap-5 sm:gap-6 md:gap-8 pb-4">
                {cartItems.map((product) => (
                  <div key={product._id}>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 sm:gap-4">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                        <img
                          src={`${import.meta.env.VITE_IMG_URL}/${product.image}`}
                          className="w-[80px] sm:w-[90px] h-[80px] sm:h-[90px] rounded-lg object-cover"
                          alt=""
                        />
                        <pre className="font-belfast font-semibold text-base sm:text-[22px] text-[#161616] whitespace-pre-wrap">
                          {product.productName} x {product.quantity}
                        </pre>
                      </div>
                      <p className="font-[Poppins] text-base sm:text-[22px] font-medium text-[#018D43]">
                        ${product.discountedPrice}
                      </p>
                    </div>
                    <hr className="border border-[#D9D9D980] h-[0.5px] mt-4" />
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-3 sm:gap-4 pb-8">
                <div className="flex justify-between items-center">
                  <p className="font-[Poppins] text-base sm:text-[22px] text-[#404040]">
                    Sub Total
                  </p>
                  <p className="font-[Poppins] text-base sm:text-[22px] text-[#404040]">
                    ${subTotal.toFixed(2)}
                  </p>
                </div>
                <hr className="border border-[#D9D9D980] h-[0.5px]" />
                <div className="flex justify-between items-center">
                  <p className="font-[Poppins] font-semibold text-lg sm:text-[28px] text-[#404040]">
                    Total
                  </p>
                  <p className="font-[Poppins] font-semibold text-lg sm:text-[28px] text-[#404040]">
                    ${total.toFixed(2)}
                  </p>
                </div>
                <hr className="border border-[#D9D9D980] h-[0.5px]" />
              </div>

              <div className="flex flex-col gap-3 mb-8">
                <p className="font-[Poppins] text-sm sm:text-base text-[#161616]">
                  Have a coupon ?{" "}
                  <span className="font-light text-[#404040]">
                    enter your code
                  </span>
                </p>
                <div className="flex flex-col sm:flex-row items-center w-full gap-2 sm:gap-0">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Coupon Code"
                    className="border border-[#BFC2CC] rounded-full w-full bg-[#FFFFFF] font-[Poppins] text-sm sm:text-base text-[#404040] py-3 ps-5 outline-none"
                  />
                  <button
                    onClick={handleApplyCoupon}
                    className="text-[#FFFFFF] bg-[#018D43] px-6 py-3 text-sm sm:text-base font-[Poppins] font-medium border border-[#018D43] rounded-full w-full sm:w-auto"
                  >
                    Apply
                  </button>
                </div>
                <hr className="border border-[#D9D9D980] h-[0.5px]" />
              </div>

              <button
                onClick={handlePlaceOrder}
                className="w-full bg-[#018D43] border cursor-pointer border-[#018D43] rounded-full font-[Poppins] text-base font-medium py-3 text-[#FFFFFF]"
              >
                Place Order
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Checkout;
