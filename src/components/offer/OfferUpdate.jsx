import React from "react";
import offer from "../../assets/images/offer.jpg";

const OfferUpdate = () => {
  return (
    <div className="w-full pt-[80px] md:pt-[130px]">
      <div className="w-[80%] mx-auto">
        <div className="relative">
          <img
            src={offer}
            className="h-[350px] sm:h-[450px] md:h-[500px] lg:h-[550px] w-full object-cover object-center rounded-2xl  blur-[4px] sm:blur-[2px] lg:!blur-none"
            alt="offer"
          />

          <div className="absolute inset-0 flex flex-col justify-center items-center text-center gap-4 sm:gap-5 md:gap-6 px-3 sm:px-4">
            <h2 className="text-[#000000] text-[20px] sm:text-[24px] md:text-[30px] lg:text-[36px] font-belfast font-semibold leading-[130%] sm:leading-[135%] md:leading-[140%]">
              Stay Up to Date with All News <br /> and Exclusive Offers
            </h2>

            <div className="bg-none sm:bg-[#0000004D] w-full max-w-[500px] sm:max-w-[532px] border-none sm:border-[#0000004D] rounded-full flex flex-col sm:flex-row justify-between items-center px-1 sm:px-4 py-1 sm:py-3 gap-4 sm:gap-3">
              <input
                type="text"
                placeholder="Enter your email address"
                className="flex-1 font-[Poppins] bg-[#0000004D] sm:bg-transparent font-regular text-[14px] sm:text-[16px] md:text-[16px] text-[#FFFFFF]  rounded-full px-5 pe-8 py-3  border border-[#0000004D] sm:border-none outline-none  sm:px-3  sm:py-2"
              />
              <button className="border border-[#FFFFFF] font-[Poppins] font-medium text-[14px] sm:text-[16px] md:text-[16px] px-8 sm:px-7 py-3 sm:py-2 bg-white rounded-full text-[#161616]">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfferUpdate;
