import React from "react";
import arrowUp from "../../assets/images/arrow-up.svg";
import facebook from "../../assets/images/fac.png";
import linkedin from "../../assets/images/linkedin.png";
import youtube from "../../assets/images/youtube.png";
import twitter from "../../assets/images/twitter.png";
import logo from "../../assets/images/logo.png";
import payOptions from "../../assets/images/payoptions.png";
import { NavLink, useLocation } from "react-router-dom";

const Footer = () => {
  const location = useLocation();
  const isProductDetails = location.pathname.includes("/blogDetails");

  return (
    <footer
      className={`w-full bg-white ${
        isProductDetails ? "pt-40px" : "pt-[80px] md:pt-[100px]"
      } pb-12`}
    >
      <div className="w-[80%] mx-auto flex flex-col ">
        <div className="flex flex-col lg:flex-row lg:gap-12 justify-between">
          <div className="lg:w-[35%] xl:w-[40%] flex flex-col gap-6">
            <div className="max-w-full sm:max-w-[90%] md:max-w-full">
              <h2 className="text-[22px] sm:text-[26px] md:text-[30px] lg:text-[36px] xl:text-[40px] font-semibold font-belfast leading-[130%] text-[#000000]">
                <span>
                  Fresh <span className="text-[#018D43]">Flavour</span>
                </span>
                <br />
                <span>
                  Endless <span className="text-[#018D43]">Possibilities</span>
                </span>
              </h2>
              <p className="font-[Poppins] text-[12px] sm:text-[14px] md:text-[16px] xl:text-[18px] text-[#404040] leading-[150%] mt-2">
                Revamp your best taste buds with delightful experience
              </p>
            </div>

            <button className="flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 border border-[#BFC2CC] font-medium text-[12px] sm:text-[14px] md:text-[16px] xl:text-[18px] rounded-full hover:bg-[#018D43] hover:text-white transition-all w-max">
              Find A Store
              <img
                src={arrowUp}
                alt="arrow"
                className="w-3 h-3 sm:w-4 sm:h-4 xl:w-5 xl:h-5"
              />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-8 lg:mt-0 w-full">
            <div className="flex flex-col gap-2">
              <h3 className="font-belfast font-semibold text-[16px] sm:text-[18px] md:text-[20px] xl:text-[22px] leading-[130%] text-[#000000]">
                Company
              </h3>

              <NavLink to="/aboutUs">
                <p className="text-[12px] font-[Poppins] sm:text-[14px] md:text-[16px] cursor-pointer xl:text-[18px] text-[#404040]">
                  About Us
                </p>
              </NavLink>

              <p className="text-[12px] font-[Poppins] sm:text-[14px] md:text-[16px] xl:text-[18px] cursor-pointer text-[#404040]">
                Shop
              </p>
              <p className="text-[12px] font-[Poppins] sm:text-[14px] md:text-[16px] xl:text-[18px] cursor-pointer text-[#404040]">
                Store Locations
              </p>
              <p className="text-[12px] font-[Poppins] sm:text-[14px] md:text-[16px] xl:text-[18px] cursor-pointer text-[#404040]">
                Our Blog
              </p>
              <p className="text-[12px] font-[Poppins] sm:text-[14px] md:text-[16px] xl:text-[18px] cursor-pointer text-[#404040]">
                Reviews
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="font-belfast font-semibold text-[16px] sm:text-[18px] md:text-[20px] xl:text-[22px] leading-[130%] text-[#000000]">
                Useful Links
              </h3>
              <NavLink>
                <p className="text-[12px] font-[Poppins] sm:text-[14px] md:text-[16px] cursor-pointer xl:text-[18px] text-[#404040]">
                  New Products
                </p>
              </NavLink>

              <p className="text-[12px] font-[Poppins] sm:text-[14px] md:text-[16px] cursor-pointer xl:text-[18px] text-[#404040]">
                Best Seller
              </p>
              <p className="text-[12px] font-[Poppins] sm:text-[14px] md:text-[16px] cursor-pointer xl:text-[18px] text-[#404040]">
                Bundle & Save
              </p>
              <p className="text-[12px] font-[Poppins] sm:text-[14px] md:text-[16px] cursor-pointer xl:text-[18px] text-[#404040]">
                Online Gift
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="font-belfast font-semibold text-[16px] sm:text-[18px] md:text-[20px] xl:text-[22px] leading-[130%] text-[#000000]">
                Information
              </h3>
              <p className="text-[12px] font-[Poppins] sm:text-[14px] md:text-[16px] xl:text-[18px] text-[#404040] cursor-pointer">
                Start a Return
              </p>

              <NavLink to="contactUs">
                <p className="text-[12px] font-[Poppins] sm:text-[14px] md:text-[16px] xl:text-[18px] text-[#404040] cursor-pointer">
                  Contact Us
                </p>
              </NavLink>

              <NavLink to="/faqs">
                <p className="text-[12px] font-[Poppins] sm:text-[14px] md:text-[16px] xl:text-[18px] text-[#404040] cursor-pointer">
                  Shipping FAQs
                </p>
              </NavLink>
              <p className="text-[12px] font-[Poppins] sm:text-[14px] md:text-[16px] xl:text-[18px] text-[#404040] cursor-pointer">
                Terms & Conditions
              </p>
              <p className="text-[12px] font-[Poppins] sm:text-[14px] md:text-[16px] xl:text-[18px] text-[#404040] cursor-pointer">
                Privacy Policy
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 flex-wrap mt-12">
          <div className="flex gap-2 sm:gap-3 md:gap-4 flex-wrap justify-center md:justify-start">
            {[facebook, linkedin, youtube, twitter].map((icon, index) => (
              <div
                key={index}
                className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full flex items-center justify-center border border-[#BFC2CC] hover:bg-[#018D43] hover:border-[#018D43] transition-all cursor-pointer"
              >
                <img
                  src={icon}
                  alt={`social-${index}`}
                  className="w-4 h-4 sm:w-6 sm:h-6 xl:w-6 xl:h-6"
                />
              </div>
            ))}
          </div>

          <div className="mt-4 md:mt-0 flex justify-center md:justify-center lg:justify-start">
            <img
              src={logo}
              className="w-[150px] sm:w-[180px] md:w-[200px] lg:w-[220px] xl:w-[250px]"
              alt="logo"
            />
          </div>

          <div className="mt-4 md:mt-0 flex justify-center md:justify-end">
            <img
              src={payOptions}
              className="w-full max-w-[200px] sm:max-w-[250px] md:max-w-[300px] xl:max-w-[350px]"
              alt="payment options"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
