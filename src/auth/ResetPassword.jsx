import axios from "axios";
import React, { useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router";
import { toast } from "react-toastify";

const ResetPassword = () => {
  const [password, setPassword] = useState("");
  const [rePassword, setRePassword] = useState("");
  const [error, setError] = useState({ password: "", rePassword: "" });
      const navigate = useNavigate()
      const { id } = useParams()

  const handleSubmit = async(e) => {


    try{
           e.preventDefault();
    let hasError = false;
    const newError = { password: "", rePassword: "" };

    if (password.length < 8) {
      newError.password = "Password must be at least 8 characters.";
      hasError = true;
    }

    if (rePassword !== password) {
      newError.rePassword = "Passwords do not match.";
      hasError = true;
    }

    setError(newError);

    if (!hasError) {

      const res = await axios.put(
        `${import.meta.env.VITE_API_URL}/auth/resetPassword/${id}`,
        {
          newPassword: password
        }
      );

      if (res.data.success) {
        toast.success(res.data.message);
        setPassword("");
        setRePassword("");
        navigate("/login");
      } else {
        toast.error(res.data.message || "OTP verification failed!");
      }


    }
    }
    catch(error) {
       toast.error(error.message)
    }

  };





  return (
    <div className="w-full lg:w-1/2 order-2 lg:order-1 flex justify-center items-center px-4 sm:px-6 md:px-12 lg:px-20 py-8">
      <div className="w-full max-w-md">
        <h1 className="text-[22px] sm:text-[26px] md:text-[30px] font-semibold text-[#161616] font-belfast mb-2">
          Reset Password
        </h1>
        <p className="text-sm font-[Poppins] sm:text-base font-regular text-[#404040] mb-9">
          Enter your new password for your account.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label className="block text-[14px] font-belfast font-semibold mb-2">Password</label>
            <input
              type="password"
              placeholder="minimum 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border font-[Poppins] border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-green-600"
            />
            {error.password && <p className="text-red-500 font-[Poppins] text-xs mt-1">{error.password}</p>}
          </div>

          <div className="mb-3">
            <label className="block text-[14px] font-belfast font-semibold mb-2">Re-enter Password</label>
            <input
              type="password"
              placeholder="minimum 8 characters"
              value={rePassword}
              onChange={(e) => setRePassword(e.target.value)}
              className="w-full border font-[Poppins] border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-green-600"
            />
            {error.rePassword && <p className="text-red-500 font-[Poppins] text-xs mt-1">{error.rePassword}</p>}
          </div>

          <label className="flex items-center gap-2 mb-10">
            <input
              type="checkbox"
              className="w-4 h-4 accent-green-600 border rounded-full"
            />
            <p className="font-[Poppins] text-[14px]">Remember Me</p>
          </label>

          <button
           onClick={handleSubmit}
            type="submit"
            className="w-full bg-[#018D43] hover:bg-green-800 text-white py-3 rounded-md cursor-pointer font-medium transition"
          >
            Set Password
          </button>
        </form>

        <p className="text-[14px] font-[Poppins] mt-4 text-[#161616] font-medium leading-[140%]">
          Back to{" "}
          <NavLink to="/login" className="text-[#018D43] hover:underline">
            Log in
          </NavLink>
        </p>
      </div>
    </div>
  );
};

export default ResetPassword;
