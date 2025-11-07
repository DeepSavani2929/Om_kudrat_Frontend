import React from "react";
import spices1 from "../../assets/images/spices1.png";
import spices2 from "../../assets/images/spices2.png";

const OrganicSpecies = () => {
  return (
    <>
      <div className="w-full pt-[80px] md:pt-[130px]">
        <div className="w-[80%] grid grid-cols-1 lg:grid-cols-2  mx-auto  justify-between gap-6">
          <img src={spices1} className="w-full" alt="" />
          <img src={spices2} className="w-full" alt="" />
        </div>
      </div>
    </>
  );
};

export default OrganicSpecies;
