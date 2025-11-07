import React from "react";
import { useLocation } from "react-router-dom";
import pulses from "../../assets/images/pulses.png";
import star2 from "../../assets/images/star2.png";

const Pulses = ({ contactbg }) => {
  const location = useLocation();
  const isContactPage = location.pathname === "/contactUs";

  const backgroundImage = isContactPage ? contactbg : pulses;

  return (
    <>
      <div className="w-full">
        <div className="">
          <div className="relative rounded-lg w-[80%] mx-auto overflow-hidden">
            <img
              src={backgroundImage}
              alt="pulses"
              className="
    w-full h-[250px] sm:h-[300px] md:h-[380px] 
    object-cover rounded-lg
    blur-[4px] sm:blur-[2px] lg:!blur-none
    transition-all duration-500
  "
            />

            <div
              className="
                absolute 
                top-6 left-4 
                sm:top-8 sm:left-6 
                md:top-10 md:left-10 
                font-[Poppins] 
                text-left
              "
            >
              <button className="flex gap-2 items-center text-[10px] sm:text-xs py-1 px-2 sm:px-3 border border-[#BFC2CC] rounded-full mb-2 cursor-pointer bg-white/70 backdrop-blur-sm">
                <span>
                  <img src={star2} alt="" className="w-3 h-3 sm:w-4 sm:h-4" />
                </span>
                <p>Black Friday</p>
              </button>

              <h2
                className="
                  font-belfast
                  font-bold 
                  text-[20px] sm:text-[24px] md:text-[36px] lg:text-3xl 
                  leading-[130%] 
                  text-[#161616]
                "
              >
                Sale 50% OFF
              </h2>

              <p
                className="
                  font-[Poppins] 
                  text-[12px] sm:text-[16px] md:text-[20px] lg:text-[22px] 
                  text-[#161616] 
                  leading-[140%]
                  pt-4
                "
              >
                All Pulses & Spices Products
              </p>
            </div>

            {/* Discover Button */}
            <button
              className="
                border border-[#018D43] bg-[#018D43] 
                text-[#FFFFFF] font-[Poppins] font-medium 
                rounded-full cursor-pointer
                text-[12px] sm:text-[14px] md:text-[16px]
                px-4 sm:px-5 py-2
                absolute 
                bottom-4 left-4 
                sm:bottom-6 sm:left-6 
                md:bottom-8 md:left-10
                transition-all
              "
            >
              Discover Now
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Pulses;
