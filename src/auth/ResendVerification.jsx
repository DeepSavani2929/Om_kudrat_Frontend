import React from "react";
import axios from "axios";
import { NavLink, useParams } from "react-router-dom"; 
import { toast } from "react-toastify";

const ResendVerification = () => {
  const { email } = useParams();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      toast.error("Email not found in URL!");
      return;
    }

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/auth/emailVerify`,
        { email }
      );

      if (res.data.success) {
        toast.success(res.data.message || "Verification email sent successfully!");
      } else {
        toast.error(res.data.message || "Failed to send verification email.");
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
        <p className="text-[14px] font-[Poppins] sm:text-base text-[#404040] mb-9">
          Enter your verification code that we sent you <br /> through your e-mail.
        </p>

        <div className="mb-5">
          <h2 className="text-[20px] font-semibold leading-[140%] text-[#018D43]">
            {email || "No email provided"}
          </h2>
        </div>

        <p className="font-[Poppins] font-medium text-[14px] mb-10 text-[#161616]">
          Didn’t receive the email?
        </p>

        <button
          onClick={handleSubmit}
          className="w-full bg-[#018D43] hover:bg-green-800 text-[#FFFFFF] font-[Poppins] font-semibold text-[18px] py-4 rounded-2xl cursor-pointer leading-[140%] transition"
        >
          Resend Verification
        </button>

        <p className="text-[14px] font-[Poppins] mt-5 text-[#161616] font-medium leading-[140%]">
          Back to{" "}
          <NavLink to="/forgotPassword" className="text-[#018D43] hover:underline">
            Forgot Password
          </NavLink>
        </p>

        <p className="text-[14px] font-[Poppins] mt-2 text-[#161616] font-medium leading-[140%]">
          Back to{" "}
          <NavLink to="/login" className="text-[#018D43] hover:underline">
            Log in
          </NavLink>
        </p>
      </div>
    </div>
  );
};

export default ResendVerification;
