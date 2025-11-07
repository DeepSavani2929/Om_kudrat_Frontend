import React from "react";
import authlogo from "../../assets/images/authlogo.jpg";
import { Outlet } from "react-router";

const Authentication = () => {
  return (
    <>
      <div className="w-full h-screen flex flex-col lg:flex-row bg-white">

         <Outlet/>
        <div className="w-full order-1 hidden lg:block lg:w-1/2  flex justify-center items-center">
          <img
            src={authlogo}
            alt="Login visual"
            className="w-full h-[250px] sm:h-[350px] md:h-[450px] lg:h-screen object-cover object-center"
          />
        </div>
      </div>
    </>
  );
};

export default Authentication;
