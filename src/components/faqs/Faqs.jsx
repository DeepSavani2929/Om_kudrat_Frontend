import React, { useState } from "react";
import placeorderbg from "../../assets/images/placeorderbg.png";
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
import SellingProducts from "../bestSellingProducts/SellingProducts";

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

const Faqs = () => {
  const [expanded, setExpanded] = useState(1);

  const handleChange = (panelId) => {
    setExpanded(expanded === panelId ? false : panelId);
  };

  return (
    <>
      <div className="w-full">
        <div className="w-[80%]  mx-auto pt-[80px] md:pt-[100px]">
          <div className="relative">
            <img
              src={placeorderbg}
              className="h-[350px] w-full object-center rounded-2xl object-cover"
              alt=""
            />
            <div className="flex flex-col gap-1 absolute top-66 bg-white pe-5 rounded-tr-2xl">
              <h2 className="font-belfast font-semibold text-[40px]">FAQs</h2>
              <p className="text-[#404040] font-[Poppins] text-[16px] leading-[140%]">
                <span>Home</span> <span>&gt;</span> <span>FAQs</span>{" "}
              </p>
            </div>
          </div>

          <div className="pt-[80px] md:pt-[100px]">
            <Box className="!w-full !font-[Poppins]">
              {faqData.map((faq) => (
                <>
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
                        <IconButton
                          disableRipple
                          sx={{
                            color: "#018D43",
                            p: 0,
                            fontSize: { xs: "14px", sm: "20px" },
                            minWidth: "27px",
                            minHeight: "27px",
                          }}
                          className="!cursor-pointer text-[#018D43] !border-2 !border-[#018D43] !rounded-full "
                        >
                          {expanded === faq.id ? <RemoveIcon /> : <AddIcon />}
                        </IconButton>

                        <Typography
                          className="!font-semibold !pb-0.5 "
                          sx={{
                            color: expanded === faq.id ? "#018D43" : "#161616",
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
                      className="!px-5 !pt-4 !pb-0 !ps-11 md:!ps-13 lg:!ps-15"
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
                    className="!my-5"
                    sx={{
                      display: expanded === faq.id ? "none" : "block",
                      borderColor: "#00000033",
                      borderRightWidth: 1,
                      height: "auto",
                      alignSelf: "stretch",
                      my: { xs: 2, sm: 3 },
                    }}
                  />
                </>
              ))}
            </Box>
          </div>
        </div>
      </div>

      <div className="pt-[80px] md:pt-[85px]">
        <SellingProducts />
      </div>
    </>
  );
};

export default Faqs;
