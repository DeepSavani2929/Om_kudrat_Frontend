import React, { useState } from "react";
import aboutImg from "../../assets/images/aboutimage.png";
import star from "../../assets/images/star.png";
import natural from "../../assets/images/natural.png";
import spices from "../../assets/images/aboutspices.png";
import user from "../../assets/images/aboutuser.png";
import rating from "../../assets/images/aboutrating.png";
import trophy from "../../assets/images/abouttrophy.png";
import natural1 from "../../assets/images/natural1.png";
import natural2 from "../../assets/images/natural2.png";
import natural3 from "../../assets/images/natural3.png";
import natural4 from "../../assets/images/natural4.png";
import naturalRight1 from "../../assets/images/naturalright1.png";
import naturalRight2 from "../../assets/images/naturalright2.png";
import naturalRight3 from "../../assets/images/naturalright3.png";
import naturalRight4 from "../../assets/images/naturalright4.png";
import naturalHalf1 from "../../assets/images/naturalhalf1.png";
import naturalHalf2 from "../../assets/images/naturalhalf2.png";
import naturalHalf3 from "../../assets/images/naturalhalf3.png";
import naturalHalf4 from "../../assets/images/naturalhalf4.png";
import faqImage from "../../assets/images/faqImage.png";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
  Divider,
  IconButton,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import Testinomial from "../testinomial/Testinomial";

const AboutUs = () => {
  const records = [
    {
      image: spices,
      score: "120+",
      title: "Pulses & Spices",
    },

    {
      image: user,
      score: "400+",
      title: "Customer Weekly",
    },

    {
      image: rating,
      score: "25+",
      title: "Years of Experience",
    },

    {
      image: trophy,
      score: "65+",
      title: "Awards Winning",
    },
  ];

  const benifits = [
    {
      icon: natural1,
      title: "Natural ingredients",
      description:
        "Quis enim lobortis scelerisque fermentum. Dolor sit amet consectetur adip RamAgree",
      naturalImage: naturalRight1,
      naturalImg: naturalHalf1,
    },

    {
      icon: natural2,
      title: "100% Pure organic",
      description:
        "Amet risus nullam eget felis eget nunc lobortis mattis aliquam elementum sagitt",
      naturalImage: naturalRight2,
      naturalImg: naturalHalf2,
    },

    {
      icon: natural3,
      title: "Experienced Test-checker",
      description:
        "Nec sagittis aliquam malesuada bibendum arcu vitae elementum sit amet nisl purus in",
      naturalImage: naturalRight3,
      naturalImg: naturalHalf3,
    },

    {
      icon: natural4,
      title: "Healthiest Product",
      description:
        "Quis enim lobortis scelerisque fermentum. Dolor sit amet consectetur adip RamAgree",
      naturalImage: naturalRight4,
      naturalImg: naturalHalf4,
    },
  ];

  const faqData = [
    {
      id: 1,
      question: "What shipping methods are available ?",
      answer:
        "Marwues rhues edites sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis.",
    },
    {
      id: 2,
      question: "How do I track my order ?",
      answer:
        "You can track your order by logging into your account and visiting the 'My Orders' section. You'll find tracking details for each order there.",
    },
    {
      id: 3,
      question: "How can I be sure of the product quality?",
      answer:
        "All our products go through strict quality checks before dispatch. We also offer easy returns if you are not satisfied.",
    },
    {
      id: 4,
      question: "How will I know if order is placed successfully?",
      answer:
        "You’ll receive an order confirmation email and SMS once your order is placed successfully.",
    },
    {
      id: 5,
      question: "Can I cancel my order?",
      answer:
        "Yes, orders can be cancelled within 24 hours of placement by visiting your 'My Orders' page.",
    },
  ];

  const [expanded, setExpanded] = useState(1);

  const handleChange = (panelId) => {
    setExpanded(expanded === panelId ? false : panelId);
  };

  return (
    <>
      <div className="w-full">
        <div className="w-[80%] mx-auto pt-[80px] md:pt-[100px]">
          <div className="relative">
            <img
              src={aboutImg}
              className="h-[350px] w-full object-center rounded-2xl object-cover"
              alt=""
            />
            <div className="flex flex-col gap-1 absolute top-66 bg-white pe-5 rounded-tr-2xl">
              <h2 className="font-belfast font-semibold text-[40px]">
                About Us
              </h2>
              <p className="text-[#404040] font-[Poppins] text-[16px] leading-[140%]">
                <span>Home</span> <span>&gt;</span> <span>About us</span>{" "}
              </p>
            </div>
          </div>

          <div className="pt-[80px] md:pt-[100px] grid grid-cols-1 xl:grid-cols-2 gap-8 sm:gap-10 xl:gap-44 items-stretch">
            {/* Left Section */}
            <div className="flex flex-col justify-between gap-4 sm:gap-8 w-full">
              <div className="flex flex-col gap-2">
                <div className="flex justify-center md:justify-start">
                  <button
                    className="flex items-center justify-center lg:justify-start
          w-[194px] gap-1 border px-3 py-1.5 border-[#BFC2CC] rounded-full "
                  >
                    <img src={star} alt="" />
                    <p className="font-[Poppins] text-xs text-[#161616]">
                      About Om Kudrat
                    </p>
                  </button>
                </div>

                <p className="font-belfast font-semibold text-[26px] sm:text-[30px] md:text-[36px] mb-3 text-[#161616] text-center sm:text-left">
                  We Are <span className="text-[#018D43]">Natural</span> <br />{" "}
                  & <span className="text-[#018D43]">Healthy</span>
                </p>

                <hr className="border border-[#BFC2CC] h-[1px] w-[90px] sm:w-[110px] mb-3 mx-auto sm:mx-0" />

                <p className="font-[Poppins] text-sm text-regular sm:text-base text-[#404040] leading-[150%] text-center sm:text-left mb-3">
                  Om kudrat is the best place to buy premium quality dry fruits
                  online. At Om kudrat, we aim to provide the best quality dry
                  fruits, nuts, and seeds. Along with this we also make sure
                  that only the best product reaches our customers. Each product
                  of Om kudrat is handpicked and purely natural. Such efforts of
                  Om kudrat, establish a benchmark of credibility among its
                  customers, making it the best place to buy dry fruits online
                  in India.
                </p>

                <p className="font-[Poppins] text-sm text-regular sm:text-base text-[#404040] leading-[150%] text-center sm:text-left">
                  Being the best healthy snack store online, Om kudrat comes up
                  with a wide range of dry fruits, nuts, and seeds.
                </p>
              </div>

              <button className="bg-[#018D43] font-[Poppins] font-medium text-base px-2 py-2.5 cursor-pointer text-[#FFFFFF] rounded-full w-full sm:w-[160px] lg:w-[145px] mx-auto sm:mx-0">
                Read More
              </button>
            </div>

            <div className="w-full relative flex items-stretch">
              <div className="relative w-full h-[300px] sm:h-[350px] lg:h-auto flex">
                <img
                  src={natural}
                  alt=""
                  className="object-contain object-center w-full h-full rounded-lg lg:max-h-[480px] xl:max-h-[520px]"
                />

                <div className="bg-[url('/images/naturalbg.png')] bg-no-repeat bg-cover w-[143px] h-[100px]  md:w-[143px] h-[100px] flex flex-col items-center justify-center gap-1 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-lg">
                  <p className="font-belfast font-semibold text-[#FFFFFF] text-[26px]">
                    25+
                  </p>
                  <p className="font-[Poppins] text-regular text-xs leading-[140%] text-[#FFFFFF] text-center">
                    <span className="text-[#FFFFFF] ps-1.5">Years Of</span>{" "}
                    <br /> Experience
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-[80px] md:pt-[100px]">
            <div
              className="
                      grid 
                     grid-cols-1          
                     sm:grid-cols-1
                     md:grid-cols-2       
                     lg:grid-cols-4       
                     gap-8
                      justify-items-center
                   "
            >
              {records.map((record, index) => (
                <div
                  key={index}
                  className="
          bg-[#EFEFEF]
          py-8  px-8 sm:px-10 md:px-12 lg:px-14
          flex flex-col items-center gap-2
          rounded-2xl 
          w-[90%] sm:w-[80%] md:w-[90%] lg:w-full
          shadow-sm hover:shadow-md transition-shadow duration-300
        "
                >
                  <img
                    src={record.image}
                    alt={record.title}
                    className="object-cover object-center h-[46px] w-[46px]"
                  />
                  <p className="font-belfast font-semibold text-[22px] sm:text-[24px] md:text-[26px] lg:text-[28px] text-[#000000]">
                    {record.score}
                  </p>
                  <p className="font-[Poppins] text-sm sm:text-base font-light text-[#404040] text-center">
                    {record.title}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-[80px] md:pt-[100px]">
            <div className="flex flex-col gap-10">
              <div className="flex flex-col lg:flex-row gap-6 lg:gap-3">
                <div className="w-full lg:w-[50%] text-center lg:text-left">
                  <div className="flex justify-center lg:justify-start mb-2">
                    <button className="flex items-center justify-center lg:justify-start w-[159px] gap-1 border px-3 py-1.5 border-[#BFC2CC] rounded-full">
                      <img src={star} alt="" />
                      <p className="font-[Poppins] text-xs text-[#161616]">
                        Choose Om Kudrat
                      </p>
                    </button>
                  </div>

                  <p className="font-belfast font-semibold text-[26px] sm:text-[30px] md:text-[34px] lg:text-[36px] leading-[140%] text-[#161616] text-center lg:text-left">
                    Why <span className="text-[#018D43]">People choose</span> Us
                  </p>
                </div>

                <div className="w-full lg:w-[50%]">
                  <p className="font-[Poppins] text-center lg:text-right text-regular text-sm sm:text-base leading-[150%] text-[#404040]">
                    “While growing up, I have seen my father selecting only the
                    best of Pluses and Spices to be packaged and sold, his motto
                    has always been providing best quality and making sure only
                    best products reach to the customers.”
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {benifits.length &&
                  benifits.map((benifit, id) => (
                    <div
                      key={id}
                      className="bg-[#F8F8F8] relative flex gap-7 rounded-3xl p-10 overflow-hidden"
                    >
                      <img src={benifit.icon} className="size-16 z-10" alt="" />
                      <div className="space-y-2.5 z-10">
                        <p className="text-2xl font-medium font-[Poppins] text-[#018D43]">
                          {benifit.title}
                        </p>
                        <p className=" leading-[140%] sm:text-Black-Olive text-[#404040] font-[Poppins] text-regular text-sm">
                          {benifit.description}
                        </p>
                      </div>
                      <img
                        src={benifit.naturalImage}
                        className="absolute blur-md xl:blur-none  md:-right-[25%] lg:-right-[8%] xl:-right-[6%]  top-0 w-auto h-full object-cover"
                        alt=""
                      />
                    </div>
                  ))}
              </div>
            </div>
          </div>

          <div className="pt-[80px] md:pt-[100px] px-4 sm:px-6 md:px-8 lg:px-0">
            <div className="flex flex-col lg:flex-row justify-between  items-center gap-10 md:gap-16 lg:gap-20">
              <div className="flex flex-col justify-between w-full lg:w-[30%] gap-6">
                <div>
                  <div className="flex justify-center lg:justify-start mb-2">
                    <button className="flex items-center justify-center lg:justify-start w-[76px] gap-1 border px-3 py-1.5 border-[#BFC2CC] rounded-full">
                      <img src={star} alt="" />
                      <p className="font-[Poppins] text-xs text-[#161616]">
                        FAQ’s
                      </p>
                    </button>
                  </div>

                  <p className="font-belfast font-semibold text-[26px] sm:text-[30px] md:text-[34px] lg:text-[36px] leading-[140%] text-[#161616] text-center lg:text-left">
                    Frequently Asked <br />
                    <span className="text-[#018D43]">Questions</span>
                  </p>
                </div>

                <div className="mt-6 sm:mt-12 md:mt-14 lg:mt-16">
                  <img
                    src={faqImage}
                    className="w-full h-full object-cover object-center rounded-xl"
                    alt=""
                  />
                </div>
              </div>

              <div className="w-full lg:w-[48%]">
                <Box className="w-full !font-[Poppins]">
                  {faqData.map((faq) => (
                    <div key={faq.id}>
                      <Accordion
                        expanded={expanded === faq.id}
                        onChange={() => handleChange(faq.id)}
                        elevation={0}
                        sx={{
                          boxShadow: "none",
                          border: "none",
                          "&::before": { display: "none" },
                          backgroundColor: "transparent",
                          width: "100%",
                        }}
                      >
                        <AccordionSummary
                          sx={{
                            px: 0,
                            "& .MuiAccordionSummary-content": {
                              margin: 0,
                              width: "100%",
                            },
                          }}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              flexDirection: "row",
                              alignItems: "center",
                              gap: { xs: 2, sm: 3, md: 4 },
                              width: "100%",
                            }}
                          >
                            {/* Icon */}
                            <IconButton
                              disableRipple
                              sx={{
                                color: "#018D43",
                                p: 0,
                                fontSize: { xs: "14px", sm: "20px" },
                                minWidth: "27px",
                                minHeight: "27px",
                              }}
                              className="!cursor-pointer text-[#018D43] !border-2 !border-[#018D43] !rounded-full"
                            >
                              {expanded === faq.id ? (
                                <RemoveIcon />
                              ) : (
                                <AddIcon />
                              )}
                            </IconButton>

                            <Typography
                              className="!font-semibold !pb-0.5"
                              sx={{
                                color:
                                  expanded === faq.id ? "#018D43" : "#161616",
                                fontFamily: "BelfastGrotesk",
                                fontSize: {
                                  xs: "14px",
                                  sm: "16px",
                                  md: "18px",
                                  lg: "20px",
                                },
                                wordBreak: "break-word",
                              }}
                            >
                              {faq.question}
                            </Typography>
                          </Box>
                        </AccordionSummary>

                        <Divider
                          className="!w-full"
                          orientation="horizontal"
                          flexItem
                          sx={{
                            display: expanded === faq.id ? "block" : "none",
                            borderColor: "#00000033",
                            borderRightWidth: 1,
                            height: "auto",
                            alignSelf: "stretch",
                            mx: { xs: 0, sm: 1, md: 2 },
                          }}
                        />

                        <AccordionDetails
                          className="!px-3 sm:!px-5 !pt-4 !pb-0 !ps-8 sm:!ps-11 md:!ps-13 lg:!ps-15"
                          sx={{
                            pt: { xs: 2, sm: 3 },
                          }}
                        >
                          <Typography
                            className="!font-[Poppins] !font-regular !text-[#404040]"
                            sx={{
                              color: "#666",
                              fontSize: {
                                xs: "13px",
                                sm: "14px",
                                md: "15px",
                                lg: "16px",
                              },
                              lineHeight: 1.6,
                              flex: 1,
                              textAlign: { xs: "left" },
                            }}
                          >
                            {faq.answer}
                          </Typography>
                        </AccordionDetails>
                      </Accordion>

                      <Divider
                        orientation="horizontal"
                        flexItem
                        className="!my-4 sm:!my-5"
                        sx={{
                          display: expanded === faq.id ? "none" : "block",
                          borderColor: "#00000033",
                          borderRightWidth: 1,
                          height: "auto",
                          alignSelf: "stretch",
                          my: { xs: 2, sm: 3 },
                        }}
                      />
                    </div>
                  ))}
                </Box>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-[80px] md:pt-[100px]">
        <Testinomial />
      </div>
    </>
  );
};

export default AboutUs;
