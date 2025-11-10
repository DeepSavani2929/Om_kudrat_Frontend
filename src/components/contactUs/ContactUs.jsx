import React, { useState } from "react";
import contactImg from "../../assets/images/contactImg.png";
import star from "../../assets/images/star.png";
import home from "../../assets/images/Home.png";
import clock from "../../assets/images/clock.png";
import calling from "../../assets/images/calling.png";
import email from "../../assets/images/sms.png";
import facebook from "../../assets/images/contactfacebook.png";
import instagram from "../../assets/images/instagram.png";
import twitter from "../../assets/images/contacttwitter.png";
import youtube from "../../assets/images/contactyoutube.png";
import Pulses from "../pulses/Pulses";
import contactbg from "../../assets/images/contactbg.png";
import axiosInstance from "../../api/axiosInstance";
import { toast } from "react-toastify";
import axios from "axios";

const ContactUs = () => {
  const [customerData, setCustomerData] = useState({
    customerName: "",
    customerEmail: "",
    question: "",
  });
  const [errors, setErrors] = useState({});

  const handleOnChange = (e) => {
    customerData[e.target.name] = e.target.value;
    console.log(customerData);
    setCustomerData({ ...customerData });
  };

  const validateForm = () => {
    let errorObj = {};

    if (!customerData.customerName.trim()) {
      errorObj.customerName = "Name is required";
    }

    if (!customerData.customerEmail.trim()) {
      errorObj.customerEmail = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(customerData.customerEmail)) {
      errorObj.customerEmail = "Enter a valid email address";
    }

    if (!customerData.question.trim()) {
      errorObj.question = "Question is required";
    }

    setErrors(errorObj);
    return Object.keys(errorObj).length === 0;
  };

  const handleOnSendMessage = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      const res = await axios.post(
      `${import.meta.env.VITE_API_URL}/contactUs/addCustomerContactDetails`,
        customerData
      );

      if (res.data.success) {
        setCustomerData({
          customerName: "",
          customerEmail: "",
          question: "",
        });
        toast.success(res.data.message);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <>
      <div className="w-full">
        <div className="w-[80%] mx-auto pt-[80px] md:pt-[100px]">
          <div className="relative">
            <img
              src={contactImg}
              className="h-[350px] w-full object-center rounded-2xl object-cover"
              alt=""
            />
            <div className="flex flex-col gap-1 absolute top-66 bg-white pe-5 rounded-tr-2xl">
              <h2 className="font-belfast font-semibold text-[40px]">
                Contact Us
              </h2>
              <p className="text-[#404040] font-[Poppins] text-[16px] leading-[140%]">
                <span>Home</span> <span>&gt;</span> <span>Contact us</span>{" "}
              </p>
            </div>
          </div>

          <div className="pt-[80px] md:pt-[100px] grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 ">
            <div className="flex flex-col gap-6 sm:gap-8 w-full">
              <div className="flex flex-col gap-2">
                <div className="flex justify-center md:justify-start">
                  <button
                    className="flex items-center 
       w-[194px] gap-1 border px-3 py-1.5 border-[#BFC2CC] rounded-full "
                  >
                    <img src={star} alt="" />
                    <p className="font-[Poppins] text-xs text-[#161616]">
                      Connect With Om Kudrat
                    </p>
                  </button>
                </div>

                <p className="font-belfast font-semibold text-[26px] sm:text-[30px] md:text-[36px] mb-3 text-[#161616] text-center sm:text-left">
                  Get In <span className="!text-[#018D43]">Touch</span> With Us
                </p>

                <hr className="border border-[#BFC2CC] h-[2px] w-[90px] sm:w-[110px] mb-1 mx-auto sm:mx-0" />

                <p className="font-[Poppins] text-sm sm:text-base text-[#404040] leading-[150%] text-center sm:text-left">
                  Your email address will not be published. Required fields{" "}
                  <br className="hidden sm:block" /> are marked*{" "}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:gap-4 font-[Poppins] font-medium text-sm text-[#404040] w-full">
                {/* Name Input */}
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={customerData.customerName}
                    name="customerName"
                    onChange={handleOnChange}
                    className={`border ${
                      errors.customerName
                        ? "border-red-500"
                        : "border-[#BFC2CC]"
                    } outline-none px-3 ps-4 py-2.5 rounded-full w-full`}
                  />
                  {errors.customerName && (
                    <p className="text-red-500 text-sm ms-3 mt-1">
                      {errors.customerName}
                    </p>
                  )}
                </div>

                {/* Email Input */}
                <div>
                  <input
                    type="text"
                    name="customerEmail"
                    value={customerData.customerEmail}
                    onChange={handleOnChange}
                    placeholder="Your Email"
                    className={`border ${
                      errors.customerEmail
                        ? "border-red-500"
                        : "border-[#BFC2CC]"
                    } outline-none px-3 ps-4 py-2.5 rounded-full w-full`}
                  />
                  {errors.customerEmail && (
                    <p className="text-red-500 text-sm ms-3 mt-1">
                      {errors.customerEmail}
                    </p>
                  )}
                </div>

                {/* Question Textarea */}
                <div>
                  <textarea
                    placeholder="Question"
                    name="question"
                    value={customerData.question}
                    onChange={handleOnChange}
                    className={`border ${
                      errors.question ? "border-red-500" : "border-[#BFC2CC]"
                    } outline-none w-full rounded-2xl resize-none pt-3 ps-3 `}
                    rows={6}
                  ></textarea>
                  {errors.question && (
                    <p className="text-red-500 text-sm ms-3 mb-1">
                      {errors.question}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  className="bg-[#018D43] px-2 py-2.5 cursor-pointer text-[#FFFFFF] rounded-full w-full sm:w-[160px] lg:w-[145px] mx-auto sm:mx-0"
                  onClick={handleOnSendMessage}
                >
                  Send Message
                </button>
              </div>
            </div>

            <div className="w-full h-[250px] sm:h-[300px] md:h-[400px] lg:h-auto">
              
{/* <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3552.8717249679403!2d-76.590178627328!3d39.35824558530241!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c80584dc8b79eb%3A0x710774894ab8a253!2sMedStar%20Good%20Samaritan%20Hospital!5e0!3m2!1sen!2sin!4v1761480890763!5m2!1sen!2sin"
                
              ></iframe> */}
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.469508851559!2d72.90346701130562!3d21.2132227804013!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be045838b31b7cf%3A0x51710add77cd7a88!2sHarikrushna%20Village%20Restaurant!5e0!3m2!1sen!2sin!4v1762777058507!5m2!1sen!2sin" width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="border rounded-2xl"></iframe>
            </div>
          </div>

          <div className="pt-[80px] md:pt-[100px] grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="flex flex-col gap-6 w-full">
              <p className="font-belfast font-semibold text-2xl text-[#161616]">
                Contact Us
              </p>

              <div className="flex flex-col gap-6 font-[Poppins]">
                <div className="flex flex-col md:flex-row md:justify-between gap-6">
                  <div className="flex flex-col  md:justify-between w-full md:w-[48%]">
                    <div className="flex items-start gap-4 mb-4 md:mb-0">
                      <img
                        src={home}
                        alt="Address"
                        className="w-[33px] h-[33px] text-[#018D43]"
                      />
                      <div className="flex flex-col">
                        <p className="font-medium text-[#161616] text-base">
                          Address
                        </p>
                        <p className="font-regular text-sm leading-[140%] text-[#404040]">
                          7563 St. Vicent Place, Glasgow
                        </p>
                      </div>
                    </div>
                    <hr className="border border-[#D9D9D9]" />
                  </div>

                  <div className="flex flex-col gap-3  w-full md:w-[48%]">
                    <div className="flex items-start mb-2 md:mb-0 gap-4">
                      <img
                        src={clock}
                        alt="Hours"
                        className="w-[33px] h-[33px] text-[#018D43]"
                      />
                      <div className="flex flex-col">
                        <p className="font-medium text-[#161616] text-base">
                          Hours
                        </p>
                        <p className="font-regular text-sm leading-[140%] text-[#404040]">
                          7 Days a week from 10:00 am <br /> to 6:00 pm
                        </p>
                      </div>
                    </div>
                    <hr className="border border-[#D9D9D9]" />
                  </div>
                </div>

                <div className="flex flex-col md:flex-row md:justify-between gap-5">
                  <div className="flex items-start gap-4 w-full md:w-[48%]">
                    <img
                      src={calling}
                      alt="Phone"
                      className="w-[33px] h-[33px] text-[#018D43]"
                    />
                    <div className="flex flex-col">
                      <p className="font-medium text-[#161616] text-base">
                        Phone
                      </p>
                      <p className="font-regular text-sm leading-[140%] text-[#404040]">
                        +09123 456 789
                      </p>
                    </div>
                  </div>

                  <hr className="border border-[#D9D9D9] md:hidden" />

                  <div className="flex items-start gap-4 w-full md:w-[48%] ">
                    <img
                      src={email}
                      alt="Email"
                      className="w-[33px] h-[33px] text-[#018D43]"
                    />
                    <div className="flex flex-col">
                      <p className="font-medium text-[#161616] text-base">
                        E-mail
                      </p>
                      <p className="font-regular text-sm leading-[140%] text-[#404040]">
                        zemes@demolink.org
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="border border-[#EFEFEF] bg-[#EFEFEF] rounded-2xl w-full">
              <div className="flex flex-col gap-6 pb-7">
                <p className="font-belfast font-semibold text-2xl text-[#161616] pt-5 ps-6 pb-1">
                  Follow Us
                </p>

                <div className="flex flex-col gap-6 md:gap-5 ps-5 pe-3 sm:ps-7 sm:pe-5 font-[Poppins]">
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-6 sm:gap-10">
                    <div className="flex flex-col justify-between  gap-5 w-full sm:w-[48%]">
                      <div className="flex items-center gap-3 sm:gap-4">
                        <img
                          src={facebook}
                          alt="Facebook"
                          className="w-[24px] sm:w-[28px] h-[24px] sm:h-[28px]"
                        />
                        <p className="font-medium text-[#161616] text-sm sm:text-base">
                          Follow Us On Facebook
                        </p>
                      </div>
                      <hr className="border border-[#D9D9D9]" />
                    </div>

                    <div className="flex flex-col gap-5 w-full sm:w-[48%]">
                      <div className="flex items-center gap-3 sm:gap-4">
                        <img
                          src={instagram}
                          alt="Instagram"
                          className="w-[24px] sm:w-[28px] h-[24px] sm:h-[28px]"
                        />
                        <p className="font-medium text-[#161616] text-sm sm:text-base">
                          Follow Us On Instagram
                        </p>
                      </div>
                      <hr className="border border-[#D9D9D9]" />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row  gap-6 sm:gap-10">
                    <div className="flex items-center gap-3 w-full sm:w-[48%]">
                      <img
                        src={twitter}
                        alt="Twitter"
                        className="w-[24px] sm:w-[28px] h-[24px] sm:h-[28px]"
                      />
                      <p className="font-medium text-[#161616] text-sm sm:text-base">
                        Join Us On Twitter
                      </p>
                    </div>
                    <hr className="border border-[#D9D9D9] md:hidden" />

                    <div className="flex items-center gap-3 w-full sm:w-[48%]">
                      <img
                        src={youtube}
                        alt="YouTube"
                        className="w-[24px] sm:w-[28px] h-[24px] sm:h-[28px]"
                      />
                      <p className="font-medium text-[#161616] text-sm sm:text-base">
                        Subscribe Us On YouTube
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-[80px] md:pt-[100px]">
        <Pulses contactbg={contactbg} />
      </div>
    </>
  );
};

export default ContactUs;
