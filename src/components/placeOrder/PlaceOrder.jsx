import React, { useState } from "react";
import placeorderbg from "../../assets/images/placeorderbg.png";
import { toast } from "react-toastify";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import PaymentForm from "./PaymentForm";
import { useLocation, useNavigate } from "react-router";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const PlaceOrder = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { state } = location;
  const deliveryData = state?.deliveryData || {};
  const cartItems = state?.cartItems || [];
  const totalPrice = state?.totalPrice || 0;
  const currency = "usd";

  const [billingData, setBillingData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    streetAddress: "",
    apartment: "",
    city: "",
    country: "",
    postcode: "",
  });

  const [errorObj, setErrorObj] = useState({});

  const handleBillingChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;

    if (name === "phone") {
      newValue = newValue.replace(/\D/g, "");
      if (newValue.length > 10) return;
    }

    setBillingData((prev) => ({ ...prev, [name]: newValue }));
  };

  const validateBillingData = () => {
    const errors = {};
    if (!billingData.firstName.trim())
      errors.firstName = "First name is required";
    if (!billingData.lastName.trim()) errors.lastName = "Last name is required";
    if (!billingData.email.trim()) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(billingData.email)) {
      errors.email = "Invalid email address";
    }
    if (!billingData.phone.trim()) {
      errors.phone = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(billingData.phone)) {
      errors.phone = "Phone number must be exactly 10 digits";
    }
    if (!billingData.streetAddress.trim())
      errors.streetAddress = "Street address is required";
    if (!billingData.apartment.trim())
      errors.apartment = "Apartment name is required";

    if (!billingData.city.trim()) errors.city = "City is required";
    if (!billingData.country.trim()) errors.country = "Country is required";
    if (!billingData.postcode.trim()) errors.postcode = "Postcode is required";

    if (billingData.apartment && billingData.apartment.length < 3) {
      errors.apartment = "Apartment name must be at least 3 characters";
    }

    setErrorObj(errors);
    return Object.keys(errors).length === 0;
  };

  const handlePaymentSuccess = async () => {
    toast.success("Payment successful!");
    navigate("/paymentSuccess");
  };

  return (
    <div className="w-full">
      <div className="w-[80%] mx-auto pt-[80px] md:pt-[100px]">
        <div className="relative">
          <img
            src={placeorderbg}
            className="h-[350px] w-full object-center rounded-2xl object-cover"
            alt="Checkout Banner"
          />
          <div className="flex flex-col gap-1 absolute top-66 bg-white pe-5 rounded-tr-2xl">
            <h2 className="font-belfast font-semibold text-[40px]">
              Place Order
            </h2>
            <p className="text-[#404040] font-[Poppins] text-[16px] leading-[140%]">
              <span>Home</span> &gt; <span>Cart</span> &gt;{" "}
              <span>Checkout</span> &gt; <span>Payment</span>
            </p>
          </div>
        </div>

        <div className="pt-[80px] grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-14 lg:gap-16">
          <div>
            <p className="pb-4 font-belfast font-semibold text-xl sm:text-2xl text-[#161616]">
              Billing Details
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 font-[Poppins]">
              {[
                {
                  label: "First name *",
                  name: "firstName",
                  placeholder: "first name ",
                },
                {
                  label: "Last name *",
                  name: "lastName",
                  placeholder: "last name",
                },
                {
                  label: "Phone number *",
                  name: "phone",
                  placeholder: "phone number",
                },
                {
                  label: "Email address *",
                  name: "email",
                  placeholder: "email address",
                },
                {
                  label: "Street Address *",
                  name: "streetAddress",
                  placeholder: "street address",
                },
                {
                  label: "Apartment",
                  name: "apartment",
                  placeholder: "apartment",
                },
                { label: "Town / City *", name: "city", placeholder: "city" },
                {
                  label: "Postcode *",
                  name: "postcode",
                  placeholder: "postcode",
                },
                { label: "Country *", name: "country", placeholder: "country" },
              ].map((field) => (
                <div
                  key={field.name}
                  className={`flex flex-col ${
                    field.name === "apartment" ? "justify-end" : ""
                  }`}
                >
                  {field.name !== "apartment" && (
                    <label className="text-sm mb-3 text-[#161616] font-belfast font-semibold leading-[140%]">
                      {field.label}
                    </label>
                  )}
                  <input
                    type="text"
                    name={field.name}
                    value={billingData[field.name]}
                    onChange={handleBillingChange}
                    className={`border font-[Poppins] font-regular text-xs ${
                      errorObj[field.name] ? "border-red-500" : "border-[#ccc]"
                    } rounded-lg px-3 py-2 focus:outline-none`}
                    placeholder={`Enter ${field.placeholder}`}
                  />
                  {errorObj[field.name] && (
                    <span className="text-red-500 text-xs mt-1 font-[Poppins] font-regular">
                      {errorObj[field.name]}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="pb-4 font-belfast font-semibold text-xl sm:text-2xl text-[#161616]">
              Payment
            </p>
            <p className="font-belfast font-semibold pb-3 text-sm text-[#161616] leading-[140%]">
              Credit Card Payment
            </p>

            <Elements stripe={stripePromise}>
              <PaymentForm
                onPaymentSuccess={handlePaymentSuccess}
                billingData={billingData}
                deliveryData={deliveryData}
                cartItems={cartItems}
                totalPrice={totalPrice}
                currency={currency}
                validateBillingData={validateBillingData}
              />
            </Elements>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrder;
