import axios from "axios";
import React, { useState } from "react";
import { useNavigate, NavLink } from "react-router";
import { toast } from "react-toastify";


const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [errorObj, setErrorObj] = useState({});
  const navigate = useNavigate()

  const validateForm = () => {
    const errors = {};

    if (!email.trim()) {
      errors.email = "Email is required";
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)) {
      errors.email = "Enter a valid email address";
    }

    setErrorObj(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    setEmail(e.target.value);
  };

   const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/auth/emailVerify`,
        { email }
      );

      if (res.data.success) {
        toast.success(res.data.message);
        setEmail("");
        setErrorObj({});
        navigate(`/resendVerification/${email}`)
      }
      else{
         toast.error(res.data.message)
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
          Forgot Password ?
        </h1>
        <p className="text-[14px] font-[Poppins] sm:text-base font-regular text-[#404040] mb-9">
          No worries, we’ll send you reset instructions.
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-10">
            <label className="block text-[16px] leading-[140%] font-belfast font-semibold mb-3">
              E-mail
            </label>
            <input
              type="email"
              placeholder="youremail@company.com"
              value={email}
              onChange={handleChange}
              className={`w-full border font-[Poppins] font-regular rounded-xl px-3 py-3 text-sm focus:outline-none focus:ring-1 ${
                errorObj.email
                  ? "border-red-500 focus:ring-red-500"
                  : "border-[#BFC2CC] focus:ring-green-600"
              } text-[#161616]`}
            />
            {errorObj.email && (
              <p className="text-red-500 text-sm font-[Poppins] mt-1">{errorObj.email}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-[#018D43] hover:bg-green-800 text-[#FFFFFF] font-[Poppins] font-semibold text-[16px] py-4 rounded-2xl cursor-pointer leading-[140%] transition"
          >
            Send E-mail
          </button>
        </form>

        <p className="text-[14px] font-[Poppins] mt-5 text-[#161616] font-medium leading-[140%]">
          Back to{" "}
          <NavLink to="/login" className="text-green-700 hover:underline">
            Log in
          </NavLink>
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
