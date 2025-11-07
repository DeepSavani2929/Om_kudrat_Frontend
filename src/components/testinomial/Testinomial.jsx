import React from "react";
import testinomial1 from "../../assets/images/testinomial1.png";
import testinomial2 from "../../assets/images/testinomial2.png";
import testinomial3 from "../../assets/images/testinomial3.png";

const Testinomial = () => {
  return (
    <>
      <div className="w-full">
        <div className="w-[80%] mx-auto">
          <div className="flex flex-col gap-6 md:gap-8">
            <div className="flex flex-col md:flex-row justify-between font-[Poppins] mb-4 gap-3 md:gap-0 text-center md:text-left">
              <h2 className="font-belfast font-semibold text-xl sm:text-2xl md:text-3xl leading-[130%] text-[#000000]">
                Testimonial
              </h2>
              <p className="font-[Poppins] font-regular text-sm sm:text-md md:text-md leading-[154%] text-[#404040]">
                Made using clean, non-toxic ingredients,
                <br className="hidden sm:block" /> our products are designed for
                everyone.
              </p>
            </div>

            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex flex-col gap-6 sm:gap-10 md:gap-12 justify-between py-4 px-3 sm:px-5 md:px-6 w-full md:w-[60%] bg-[#F8F6F1] border border-[#F8F6F1] rounded-2xl">
                <p className="font-semibold font-belfast text-base sm:text-lg md:text-2xl lg:text-3xl leading-[140%] text-[#000000]">
                  “ I've been a loyal customer of Om Kudrat Pulses & Spices for
                  over a year now, and I couldn't be happier with their
                  products. The quality of their spices is unmatched, and the
                  freshness is evident in every meal I prepare. ”
                </p>

                <div className="flex gap-3 sm:gap-4 items-center mb-3">
                  <img
                    src={testinomial1}
                    className="w-[55px] sm:w-[65px] md:w-[86px] h-[55px] sm:h-[65px] md:h-[86px] rounded-2xl"
                    alt=""
                  />
                  <div className="font-[Poppins] text-left">
                    <p className="font-medium text-base sm:text-lg md:text-[22px] text-[#000000]">
                      Anjali Patel
                    </p>
                    <p className="font-light text-xs sm:text-sm md:text-xs">
                      House Wife
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4 w-full md:w-[40%] px-3 sm:px-4 md:px-3 py-3 border border-[#E3F6EA] rounded-2xl bg-[#E3F6EA]">
                <img
                  src={testinomial2}
                  className="w-full h-[160px] sm:h-[190px] md:h-[210px] border border-[#E3F6EA] rounded-2xl object-cover

                  "
                  alt=""
                />

                <div className="flex flex-col px-2 sm:px-4 gap-6 sm:gap-8 md:gap-10">
                  <p className="font-belfast font-semibold text-base sm:text-lg md:text-[24px] leading-[140%] text-[#000000]">
                    “ As a professional chef, Om Kudrat Pulses & Spices has
                    consistently delivered top-notch products that meet my high
                    standards. ”
                  </p>

                  <div className="pb-3 sm:pb-5 font-[Poppins] mb-3 text-left">
                    <p className="font-medium text-base sm:text-lg md:text-[22px] text-[#000000]">
                      Rajesh Kumar
                    </p>
                    <p className="font-light text-xs sm:text-xs md:text-xs text-[#404040]">
                      Professional Chef
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row justify-between gap-4">
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full md:w-[70%] bg-[#E1E7F8] border border-[#E1E7F8] rounded-2xl px-4 sm:px-6 pt-3 pb-4">
                <div className="flex flex-col justify-between gap-10 sm:gap-14 pt-2 sm:pt-4 text-left">
                  <p className="font-belfast font-semibold text-base sm:text-lg md:text-[24px] leading-[140%] text-[#000000] sm:mr-10">
                    "Om Kudrat Pulses & Spices has transformed my cooking. The
                    difference in quality compared to other brands is
                    incredible. ”
                  </p>
                  <div className="font-[Poppins] pb-2 sm:pb-5">
                    <p className="font-medium text-lg sm:text-xl md:text-[22px] text-[#000000]">
                      Meera Singh
                    </p>
                    <p className="font-light text-xs sm:text-xs md:text-xs text-[#404040]">
                      House Wife
                    </p>
                  </div>
                </div>

                <div className="flex justify-center sm:justify-end">
                  <img
                    src={testinomial3}
                    className="w-[260px] sm:w-[320px] md:w-[450px] object-contain"
                    alt=""
                  />
                </div>
              </div>

              <div className="w-full md:w-[30%] flex flex-col justify-between gap-10 sm:gap-20 px-4 sm:px-6 py-6 bg-[#1C1A1F] border border-[#1C1A1F] rounded-2xl text-center md:text-left">
                <div>
                  <h2 className="font-belfast font-semibold  text-[28px] sm:text-[34px] md:text-[25px]  lg:text-[30px] xl:text-[40px] text-[#FFFFFF] leading-[140%]">
                    Explore Over Community
                  </h2>
                </div>

                <div>
                  <button className="bg-[#018D43] border border-[#018D43] rounded-full px-5 sm:px-6 py-2 text-[#FFFFFF] text-sm sm:text-base">
                    <p className="font-[Poppins] font-medium text-[14px] cursor-pointer">
                      Join Community
                    </p>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Testinomial;
