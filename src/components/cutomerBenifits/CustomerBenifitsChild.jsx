import React from "react";

const CustomerBenifitsChild = ({ item }) => {
  return (
    <div className="bg-[#F2F2F2] flex flex-col items-center justify-center text-center py-12 px-6 rounded-2xl shadow-sm overflow-hidden transition-transform duration-300 hover:scale-[1.02]">
      <img
        src={item.image}
        alt={item.title}
        className="w-10 h-10 mb-4 object-contain"
      />

      <h3 className="text-[18px] font-belfast font-semibold text-[#000000] font-[Poppins]">
        {item.title}
      </h3>

      <p className="text-[13px] md:text-[14px] font-[Poppins] font-light text-[#404040] mt-1">
        {item.description}
      </p>
    </div>
  );
};

export default CustomerBenifitsChild;
