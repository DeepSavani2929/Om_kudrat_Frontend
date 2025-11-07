import React, { useState } from "react";
import facebook from "../assets/images/facebook.png";
import google from "../assets/images/google.png";
import axios from "axios";
import { NavLink, useNavigate } from "react-router";
import { toast } from "react-toastify";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    remember: false,
    agree: false,
  });

  const [errorObj, setErrorObj] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate()

  const validateForm = () => {
    const errors = {};

    if (!formData.name.trim()) {
      errors.name = "Name is required";
    } else if (formData.name.trim().length < 3) {
      errors.name = "Name must be at least 3 characters";
    }

    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      errors.email = "Enter a valid email address";
    }

    if (!formData.password) {
      errors.password = "Password is required";
    } else if (formData.password.length < 8) {
      errors.password = "Password must be at least 8 characters";
    }

    if (!formData.confirmPassword) {
      errors.confirmPassword = "Please confirm your password";
    } else if (formData.confirmPassword !== formData.password) {
      errors.confirmPassword = "Passwords do not match";
    }

    if (!formData.agree) {
      errors.agree = "You must agree to Terms & Privacy";
    }

    setErrorObj(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      setLoading(true);

      const { name, email, password } = formData;

      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/auth/registerUser`,
        { name, email, password }
      );

      if (res.data.success) {
        setFormData({
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
          remember: false,
          agree: false,
        });
        toast.success(res.data.message)
        navigate("/login")
        setErrorObj({});
      }
    } catch (error) {
         toast.error(error.message)
     
    } 
  };

  return (
    <div className="w-full lg:w-1/2 order-2 lg:order-1 flex justify-center items-center px-4 sm:px-6 md:px-12 lg:px-20 py-8">
      <div className="w-full max-w-md">
        <h1 className="text-[22px] sm:text-[26px] md:text-[30px] font-belfast font-semibold text-[#161616]  mb-2">
          Get Started Now
        </h1>
        <p className="text-sm font-[Poppins] sm:text-base text-[#404040] mb-9">
          Enter your credentials to create your account
        </p>

  
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6 font-[Poppins]">
          <button className="flex items-center justify-center gap-2 border border-gray-300 w-full py-2 rounded-md text-[14px] hover:bg-gray-50 transition">
            <img src={google} alt="" />
            <p className="pt-0.5"> Log in with Google</p>
          </button>
          <button className="flex items-center justify-center gap-2 border border-gray-300 w-full py-2 rounded-md text-[14px] hover:bg-gray-50 transition">
            <img src={facebook} alt="" />
            <p className="pt-1">Log in with Facebook</p>
          </button>
        </div>

        <div className="flex items-center my-6">
          <div className="flex-1 border-t border-gray-300"></div>
          <p className="px-2 text-sm text-gray-500">or</p>
          <div className="flex-1 border-t border-gray-300"></div>
        </div>

        <form onSubmit={handleSubmit} noValidate>
      
          <div className="mb-6">
            <label className="block text-[14px] font-medium mb-2">Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full font-[Poppins] border ${
                errorObj.name ? "border-red-500" : "border-gray-300"
              } rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 ${
                errorObj.name ? "focus:ring-red-500" : "focus:ring-green-600"
              }`}
            />
            {errorObj.name && (
              <p className="text-red-500 font-[Poppins] text-sm mt-1">{errorObj.name}</p>
            )}
          </div>


          <div className="mb-6">
            <label className="block text-[14px]  font-belfast font-semibold  mb-2">
              E-mail Address
            </label>
            <input
              type="email"
              name="email"
              placeholder="youremail@company.com"
              value={formData.email}
              onChange={handleChange}
              className={`w-full font-[Poppins] border ${
                errorObj.email ? "border-red-500" : "border-gray-300"
              } rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 ${
                errorObj.email ? "focus:ring-red-500" : "focus:ring-green-600"
              }`}
            />
            {errorObj.email && (
              <p className="text-red-500 font-[Poppins] text-sm mt-1">{errorObj.email}</p>
            )}
          </div>


          <div className="mb-6">
            <label className="block text-[14px] font-belfast font-semibold mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="minimum 8 characters"
              value={formData.password}
              onChange={handleChange}
              className={`w-full font-[Poppins] border ${
                errorObj.password ? "border-red-500" : "border-gray-300"
              } rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 ${
                errorObj.password ? "focus:ring-red-500" : "focus:ring-green-600"
              }`}
            />
            {errorObj.password && (
              <p className="text-red-500 font-[Poppins] text-sm mt-1">{errorObj.password}</p>
            )}
          </div>

   
          <div className="mb-2">
            <label className="block text-[14px] font-belfast font-semibold mb-2">
              Re-enter Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="minimum 8 characters"
              value={formData.confirmPassword}
              onChange={handleChange}
              className={`w-full font-[Poppins] border ${
                errorObj.confirmPassword ? "border-red-500" : "border-gray-300"
              } rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 ${
                errorObj.confirmPassword
                  ? "focus:ring-red-500"
                  : "focus:ring-green-600"
              }`}
            />
            {errorObj.confirmPassword && (
              <p className="text-red-500 font-[Poppins] text-sm mt-1">
                {errorObj.confirmPassword}
              </p>
            )}
          </div>


          <div className="flex justify-between items-center text-sm mt-2">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="w-4 h-4 accent-green-600 border rounded-full"
                />
                <p className="font-[Poppins] text-[14px]">Remember Me</p>
              </label>
              <NavLink
                to="/forgotPassword"
                className="font-[Poppins] text-[14px] text-[#018D43] hover:underline"
              >
                Forgot Password?
              </NavLink>
            </div>

          <div className="flex items-start gap-2 text-sm mt-10">
            <input
              type="checkbox"
              name="agree"
              checked={formData.agree}
              onChange={handleChange}
              className="w-4 h-4 mt-1 accent-green-600"
            />
            <p className="font-[Poppins] font-medium  text-[14px] mb-8">
              I agree to the{" "}
              <a href="#" className="underline">
                Terms & Privacy
              </a>
            </p>
          </div>
          {errorObj.agree && (
            <p className="text-red-500 text-sm font-[Poppins] mt-[-20px] mb-4">
              {errorObj.agree}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-green-700 hover:bg-green-800 text-white py-3 rounded-md cursor-pointer font-medium transition"
            disabled={loading}
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="text-[14px] font-[Poppins] mt-4 text-[#161616] font-medium leading-[140%]">
          Have an account?{" "}
          <NavLink to="/login" className="text-green-700 hover:underline">
            Log in
          </NavLink>
        </p>
      </div>
    </div>
  );
};

export default Register;
