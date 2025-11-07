import React from "react";
import heroSection from "../../assets/images/herosection.png";
import messager from "../../assets/images/messager.png";
import downarrow from "../../assets/images/downarrow.png";
import spice from "../../assets/images/kitchen_objects.jpg";
import star from "../../assets/images/star.png";
import heroProductLogo from "../../assets/images/heroProductLogo.png";
import healthyStar from "../../assets/images/healthyStar.png";
import arrowup from "../../assets/images/arrow-up.svg";
import herosectionfull from "../../assets/images/herosectionfull.jpg";

const OrganicSeeds = () => {
  return (
    <div className="w-full pt-[120px] md:pt-[130px] lg:pt[140px] ">
      <div className="w-[80%] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6">
          <div className="relative rounded-3xl overflow-hidden min-h-[520px] flex  items-center ">
            <div
              className=" 
              xl:h-full z-70 ps-6 sm:ps-10 xl:ps-0 lg:py-3"
            >
              <div className="flex justify-start flex-wrap gap-3 mb-4">
                <button className="px-5 py-2  flex items-center gap-2 rounded-full text-xs sm:text-sm font-normal cursor-pointer shadow-sm border border-[#BFC2CC] text-[#161616] bg-white/80">
                  <span>
                    <img src={star} alt="" className="w-3 sm:w-4" />
                  </span>
                  Seeds
                </button>
                <button className="border font-[Poppins] border-[#BFC2CC] flex items-center gap-2 px-5 py-2 rounded-full cursor-pointer text-xs sm:text-sm font-normal text-[#161616] bg-white/80">
                  <span>
                    <img src={star} alt="" className="w-3 sm:w-4" />
                  </span>
                  Organic
                </button>
              </div>

              <h1
                className="font-belfast  text-gray-900 font-semibold leading-[150%] mb-6
                text-[20px] sm:text-[24px] md:text-[32px] lg:text-[38px] 
              "
              >
                <span className="text-[#018D43]">PULSES & SPICES: </span>
                <span className="text-[#161616]">FRESH</span>
                <br />
                <span className="text-[#161616] pe-0.5">FLAVOURS,</span>{" "}
                <span className="text-[#018D43]">ENDLESS</span>
                <br />
                <span className="text-[#161616]">POSSIBILITIES</span>
              </h1>

              <p className="border border-[#BFC2CC] w-[140px] sm:w-[180px] md:w-[218px] mx-auto lg:mx-0"></p>

              <p className="text-black xl:text-gray-700 text-sm sm:text-base md:text-lg mb-8 max-w-md mx-auto lg:mx-0">
                Revamp your best taste buds with <br /> a delightful experience.
              </p>

              <div className="flex justify-start  mb-10 font-[Poppins] flex-wrap">
                <button className="bg-[#018D43] hover:bg-white text-[14px] sm:text-[16px] md:text-[18px] cursor-pointer text-[#FFFFFF] hover:text-[#161616] px-6 sm:px-8 py-2 sm:py-3 rounded-full font-semibold border border-[#018D43]">
                  Shop Now
                </button>
                <button className="bg-transparent hover:bg-emerald-700 text-[14px] sm:text-[16px] md:text-[18px] cursor-pointer text-[#161616] hover:text-[#FFFFFF] px-6 sm:px-8 py-2 sm:py-3 rounded-full font-semibold border border-[#BFC2CC]">
                  Explore
                </button>
              </div>

              <div className="flex justify-start items-center gap-3">
                <button className="w-10 h-10 sm:w-12 sm:h-12 bg-white border border-gray-200 rounded-full flex items-center justify-center hover:border-emerald-600 transition-colors shadow-sm">
                  <img src={messager} alt="" className="w-4 sm:w-5" />
                </button>
                <button className="w-10 h-10 sm:w-12 sm:h-12 bg-white border border-gray-200 rounded-full flex items-center justify-center hover:border-emerald-600 transition-colors shadow-sm">
                  <img src={downarrow} alt="" className="w-4 sm:w-5" />
                </button>
              </div>
            </div>

            <div className="hidden xl:block absolute left-80 h-full">
              <img src={heroSection} className="w-[634px  ] h-full" alt="" />
              <div className="absolute bg-[#FFFFFF80] bg-opacity-60 backdrop-blur-md border border-[#FFFFFF80] text-white px-4 w-[170px] py-3 rounded-2xl top-4 right-4 shadow-xl ml-auto z-10">
                <div className="flex items-center justify-between gap-2 mb-1 font-[Poppins]">
                  <div className="text-[26px] text-[#161616] font-semibold">
                    24K
                  </div>
                  <button className="w-8 h-8 rounded-full flex justify-center">
                    <img src={arrowup} className="w-[18px] h-[18px]" alt="" />
                  </button>
                </div>
                <div className="text-[12px] font-[Poppins] leading-[140%] text-[#404040] opacity-90">
                  Total Sale of Last <br /> Month
                </div>
              </div>

              <div className="absolute bottom-4 left-4 bg-[#16161666] font-[Poppins] border border-[#FFFFFF80] bg-opacity-60 backdrop-blur-md text-white px-4 py-2 rounded-full text-[12px] flex items-center gap-2 shadow-lg z-10">
                <span className="text-[#C3FFE5]">
                  <img src={healthyStar} alt="" />
                </span>{" "}
                <p>Purity is our tradition</p>
              </div>
            </div>

            <div className="xl:hidden absolute h-full w-full">
              <img
                src={herosectionfull}
                alt=""
                className="w-full h-full object-cover blur-sm"
              />
            </div>
          </div>

          <div className="flex flex-col min-h-[520px] justify-between gap-8 font-[Poppins]">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-[16px] font-belfast font-semibold pb-1">
                  Natural Spice
                </p>
                <p className="border border-[#BFC2CC] w-[100px]"></p>
                <p>
                  We are focusing on <br /> Natural spice
                </p>
              </div>
              <div>
                <img src={heroProductLogo} alt="" />
              </div>
            </div>

            <div
              className="relative rounded-3xl overflow-hidden shadow-xl h-[380px] flex items-end p-6"
              style={{
                backgroundImage: `url(${spice})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute top-6 left-6 bg-[#FFFFFF80] font-[Poppins] border border-[#FFFFFF80] bg-opacity-60 backdrop-blur-md text-white px-4 py-2 rounded-full text-[12px] flex items-center gap-2 shadow-lg z-10">
                <span className="text-[#C3FFE5]">
                  <img src={healthyStar} alt="" />
                </span>{" "}
                Healthy
              </div>

              <div className="relative bg-[#16161666] bg-opacity-60 backdrop-blur-md border border-[#FFFFFF80] text-white px-4 py-3 rounded-2xl shadow-xl ml-auto z-10">
                <div className="flex items-center justify-between gap-2 mb-1 font-[Poppins]">
                  <div className="text-[24px] sm:text-[26px] text-[#FFFFFF] font-semibold">
                    17
                  </div>
                  <button className="w-8 h-8 rounded-full flex justify-center">
                    <img
                      src={arrowup}
                      className="filter invert w-[18px] h-[18px]"
                      alt=""
                    />
                  </button>
                </div>
                <div className="text-[12px] font-[Poppins] leading-[140%] text-[#C9C9C9] opacity-90">
                  Winning Award &<br />
                  Certificates
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrganicSeeds;
