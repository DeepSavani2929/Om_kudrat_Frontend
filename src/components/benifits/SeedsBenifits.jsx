import React from "react";
import organicchart from "../../assets/images/organicchart.png";

const SeedsBenifits = () => {
  return (
    <div className="w-[80%] mx-auto pt-[80px] md:pt-[130px]">
      <section className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
        <div className="flex-1 flex flex-col justify-center items-center lg:items-start text-center lg:text-left">
          <h2 className="text-[22px] sm:text-3xl md:text-4xl font-belfast font-semibold mb-3 leading-snug md:leading-tight ">
            Organic <span className="text-[#018d43]">Seeds</span>
            <br />
            for Healthier <br />
            Gardens
          </h2>
          <p className="mt-4 sm:mt-6 text-[#404040] max-w-md font-normal font-[Poppins] text-[12px] sm:text-sm md:text-base leading-relaxed">
            Om Kudrat Seed & Spices, your ultimate destination for premium
            quality seeds and spices. Our e-commerce platform is designed to
            bring the rich flavors and health benefits of natural products
            straight to your doorstep.
          </p>
        </div>

        <div className="flex justify-center flex-1 w-full">
          <img
            src={organicchart}
            alt="Organic Chart"
            className="w-[200px] sm:w-[260px] md:w-[320px] lg:w-[360px] xl:w-[420px] h-auto object-contain"
          />
        </div>

        <div className="flex-1 flex flex-col justify-center items-center lg:items-start text-center lg:text-left">
          <p className="text-[#404040] max-w-md font-normal font-[Poppins] text-[12px] sm:text-sm md:text-base leading-relaxed">
            We pride ourselves on sourcing the finest seeds and spices, ensuring
            that each product meets the highest standards of purity and
            freshness. Whether you're a home cook looking to add a touch of
            authenticity to your dishes or a professional chef in search of
            exceptional ingredients, Om Kudrat has something for everyone.
          </p>
        </div>
      </section>
    </div>
  );
};

export default SeedsBenifits;
