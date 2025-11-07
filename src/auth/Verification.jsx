import React, { useState, useRef } from "react";
import axios from "axios";
import { useParams, useNavigate, NavLink } from "react-router-dom";
import { toast } from "react-toastify";

const Verification = () => {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [error, setError] = useState("");
  const inputRefs = useRef([]);
  const { id, resetPasswordToken } = useParams(); 
  const navigate = useNavigate();


  const handleChange = (e, index) => {
    const value = e.target.value;

    if (/^[0-9]?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < inputRefs.current.length - 1) {
        inputRefs.current[index + 1].focus();
      }
    }
  };


  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      if (!otp[index] && index > 0) {
        inputRefs.current[index - 1].focus();
      } else {
        const newOtp = [...otp];
        newOtp[index] = "";
        setOtp(newOtp);
      }
    }
  };

  const handlePaste = (e) => {
    const pasteData = e.clipboardData.getData("text").slice(0, 4);
    if (/^\d+$/.test(pasteData)) {
      const newOtp = pasteData.split("");
      setOtp([...newOtp, "", "", "", ""].slice(0, 4));
      newOtp.forEach((_, i) => {
        if (inputRefs.current[i]) inputRefs.current[i].value = newOtp[i];
      });
      const nextIndex = Math.min(pasteData.length, 3);
      inputRefs.current[nextIndex].focus();
    }
    e.preventDefault();
  };

  
  const handleSubmit = async (e) => {
    e.preventDefault();

    const otpValue = otp.join("");
    if (otpValue.length < 4 || otp.includes("")) {
      setError("Please enter all 4 digits of the OTP.");
      return;
    }
    setError("");

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/auth/otpVerify`,
        {
          id,
          token: resetPasswordToken,
          otp: otpValue,
        }
      );

      if (res.data.success) {
        toast.success(res.data.message || "OTP Verified Successfully!");
        setOtp(["", "", "", ""]);

        navigate(`/resetPassword/${id}`);
      } else {
        toast.error(res.data.message || "OTP verification failed!");
      }
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message || "Something went wrong. Try again."
      );
    }
  };

  return (
    <div className="w-full lg:w-1/2 order-2 lg:order-1 flex justify-center items-center px-4 sm:px-6 md:px-12 lg:px-20 py-8">
      <div className="w-full max-w-md">
        <h1 className="text-[22px] sm:text-[26px] md:text-[30px] font-semibold text-[#161616] font-belfast mb-2">
          Verify Code
        </h1>
        <p className="text-[14px] font-[Poppins] sm:text-base text-[#404040] mb-10">
          Enter your verification code that we sent you <br /> through your e-mail.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="flex gap-6 mb-4">
            {otp.map((value, index) => (
              <input
                key={index}
                type="text"
                maxLength={1}
                value={value}
                onChange={(e) => handleChange(e, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                onPaste={handlePaste}
                ref={(el) => (inputRefs.current[index] = el)}
                className="w-[55px] font-[Poppins] sm:w-[60px] md:w-[65px] h-[65px] sm:h-[70px] md:h-[75px] text-center text-2xl font-belfast font-semibold border-2 border-green-700 rounded-md bg-[#EFEFEF] focus:outline-none focus:ring-2 focus:ring-green-600"
              />
            ))}
          </div>

          {error && <p className="text-red-500 text-sm font-[Poppins] mb-3">{error}</p>}

          <button
            type="submit"
            className="w-full bg-[#018D43] hover:bg-green-800 text-[#FFFFFF] font-[Poppins] font-semibold text-[18px] py-4 rounded-2xl cursor-pointer leading-[140%] transition"
          >
            Verify Code
          </button>
        </form>

        <p className="text-[14px] font-[Poppins] mt-5 text-[#161616] font-medium leading-[140%]">
          Back to{" "}
          <NavLink to="/forgotPassword" className="text-[#018D43] hover:underline">
            Forgot Password
          </NavLink>
        </p>
      </div>
    </div>
  );
};

export default Verification;
