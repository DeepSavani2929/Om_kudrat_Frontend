import React from "react";
import CustomerBenifitsChild from "./CustomerBenifitsChild";
import box from "../../assets/images/box.png";
import group from "../../assets/images/group.png";
import messages from "../../assets/images/messages.png";
import card from "../../assets/images/card.png";

const CustomerBenifits = () => {
  const benifits = [
    {
      image: box,
      title: "Free Shipping",
      description: "Free Shipping for order over $130.",
    },
    {
      image: group,
      title: "Returns",
      description: "Within 30 days for an exchanges.",
    },
    {
      image: messages,
      title: "Online Support",
      description: "24 Hours a day, 7 Days a week",
    },
    {
      image: card,
      title: "Flexible Payment",
      description: "Pay with Multiple Credit cards",
    },
  ];

  return (
    <div className="w-full flex justify-center pt-[80px] md:pt-[130px] bg-white">
      <div className="w-[80%] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {benifits.map((item, index) => (
          <CustomerBenifitsChild
            key={index}
            item={item}
            index={index}
            length={benifits.length}
          />
        ))}
      </div>
    </div>
  );
};

export default CustomerBenifits;
