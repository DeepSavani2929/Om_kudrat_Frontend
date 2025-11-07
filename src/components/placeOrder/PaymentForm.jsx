import React, { useState } from "react";
import {
  useStripe,
  useElements,
  CardNumberElement,
  CardExpiryElement,
  CardCvcElement,
} from "@stripe/react-stripe-js";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import axiosInstance from "../../api/axiosInstance";

const PaymentForm = ({
  onPaymentSuccess,
  billingData,
  deliveryData,
  cartItems,
  totalPrice,
  currency,
  validateBillingData,
}) => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const { clearCart, refreshCart } = useCart();

  const [isProcessing, setIsProcessing] = useState(false);
  const [cardName, setCardName] = useState("");
  const [errorObj, setErrorObj] = useState({});
  const [cardComplete, setCardComplete] = useState({
    number: false,
    expiry: false,
    cvc: false,
  });

  const validatePaymentForm = () => {
    const errors = {};
    if (!cardName.trim()) errors.cardName = "Name on card is required";
    if (!cardComplete.number) errors.cardNumber = "Card number is required";
    if (!cardComplete.expiry) errors.cardExpiry = "Expiry date is required";
    if (!cardComplete.cvc) errors.cardCvc = "Security code is required";
    setErrorObj(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const isBillingValid = validateBillingData();
    const isPaymentValid = validatePaymentForm();

    if (!isBillingValid || !isPaymentValid) {
      toast.error("Please fix the highlighted errors before proceeding.");
      return;
    }

    if (!stripe || !elements) {
      toast.error("Stripe is not ready yet.");
      return;
    }

    try {
      setIsProcessing(true);

      const res = await axiosInstance.post(
        `/buyAllCartProducts/createPaymentIntent`,
        {
          cartItems,
          billingData,
          deliveryData,
          totalPrice,
          currency,
        }
      );

      const clientSecret = res.data?.clientSecret;
      if (!clientSecret) {
        toast.error("Failed to initialize payment.");
        setIsProcessing(false);
        return;
      }

      const cardNumber = elements.getElement(CardNumberElement);
      const { paymentIntent, error } = await stripe.confirmCardPayment(
        clientSecret,
        {
          payment_method: {
            card: cardNumber,
            billing_details: {
              name:
                cardName || `${billingData.firstName} ${billingData.lastName}`,
              email: billingData.email,
              phone: billingData.phone,
              address: {
                line1: billingData.streetAddress,
                city: billingData.city,
                country: billingData.country,
                postal_code: billingData.postcode,
              },
            },
          },
        }
      );

      if (error) {
        toast.error(error.message);
        navigate("/paymentFailed");
        setIsProcessing(false);
        return;
      }

      if (paymentIntent.status === "succeeded") {
        toast.success("Payment successful!");

        clearCart();

        setTimeout(() => {
          refreshCart();
        }, 2000);

        onPaymentSuccess();
      }
    } catch (err) {
      console.error("Payment Error:", err);
      toast.error("Payment failed. Try again.");
      navigate("/paymentFailed");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleElementChange = (type) => (event) => {
    setCardComplete((prev) => ({
      ...prev,
      [type]: event.complete,
    }));

    setErrorObj((prev) => ({
      ...prev,
      [type === "number"
        ? "cardNumber"
        : type === "expiry"
        ? "cardExpiry"
        : "cardCvc"]: event.error ? event.error.message : "",
    }));
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 font-[Poppins]"
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-col">
          <div
            className={`border ${
              errorObj.cardNumber ? "border-red-500" : "border-[#ccc]"
            } rounded-lg px-3 py-2`}
          >
            <CardNumberElement
              onChange={handleElementChange("number")}
              options={{
                style: {
                  base: {
                    fontSize: "14px",
                    color: "#404040",
                    fontFamily: "Poppins, sans-serif",
                    "::placeholder": { color: "#A1A1A1" },
                  },
                  invalid: { color: "#E5424D" },
                },
              }}
            />
          </div>
          {errorObj.cardNumber && (
            <span className="text-red-500 text-xs mt-1 font-[Poppins] font-regular">
              {errorObj.cardNumber}
            </span>
          )}
        </div>

        <div className="flex gap-3">
          <div className="w-1/2 flex flex-col">
            <div
              className={`border ${
                errorObj.cardExpiry ? "border-red-500" : "border-[#ccc]"
              } rounded-lg px-3 py-2`}
            >
              <CardExpiryElement
                onChange={handleElementChange("expiry")}
                options={{
                  style: {
                    base: {
                      fontSize: "14px",
                      color: "#404040",
                      fontFamily: "Poppins, sans-serif",
                      "::placeholder": { color: "#A1A1A1" },
                    },
                    invalid: { color: "#E5424D" },
                  },
                }}
              />
            </div>
            {errorObj.cardExpiry && (
              <span className="text-red-500 text-xs mt-1 font-[Poppins] font-regular">
                {errorObj.cardExpiry}
              </span>
            )}
          </div>

          <div className="w-1/2 flex flex-col">
            <div
              className={`border ${
                errorObj.cardCvc ? "border-red-500" : "border-[#ccc]"
              } rounded-lg px-3 py-2`}
            >
              <CardCvcElement
                onChange={handleElementChange("cvc")}
                options={{
                  style: {
                    base: {
                      fontSize: "14px",
                      color: "#404040",
                      fontFamily: "Poppins, sans-serif",
                      "::placeholder": { color: "#A1A1A1" },
                    },
                    invalid: { color: "#E5424D" },
                  },
                }}
              />
            </div>
            {errorObj.cardCvc && (
              <span className="text-red-500 text-xs mt-1 font-[Poppins] font-regular">
                {errorObj.cardCvc}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col">
          <input
            type="text"
            value={cardName}
            onChange={(e) => setCardName(e.target.value)}
            placeholder="Enter name on card"
            className={`border ${
              errorObj.cardName ? "border-red-500" : "border-[#ccc]"
            } rounded-lg px-3 py-2 text-sm focus:outline-none font-[Poppins]`}
          />
          {errorObj.cardName && (
            <span className="text-red-500 text-xs mt-1 font-[Poppins] font-regular">
              {errorObj.cardName}
            </span>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={!stripe || isProcessing}
        className={`bg-[#018D43] cursor-pointer text-white py-3 rounded-full text-center text-[16px] font-semibold mt-2 ${
          isProcessing ? "opacity-70 cursor-not-allowed" : "hover:bg-[#016c34]"
        }`}
      >
        {isProcessing ? "Processing..." : "Pay Now"}
      </button>
    </form>
  );
};

export default PaymentForm;
