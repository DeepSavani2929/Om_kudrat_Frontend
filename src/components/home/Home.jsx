import React from "react";
import SeedsBenifits from "../benifits/SeedsBenifits";
import SellingProducts from "../bestSellingProducts/SellingProducts";

import OfferUpdate from "../offer/OfferUpdate";
import Products from "../products/Products";
import Pulses from "../pulses/Pulses";
import OrganicSeeds from "../heroSection/OrganicSeeds.jsx";
import OrganicSpecies from "../species/OrganicSpecies.jsx";
import Testinomial from "../testinomial/Testinomial.jsx";
import TrendingProducts from "../trendingProducts/TrendingProducts.jsx";
import CustomerBenifits from "../cutomerBenifits/customerBenifits.jsx";
import BlogSection from "../blogSection/BlogSection.jsx";

const Home = () => {
  return (
    <>
      <div>
        <OrganicSeeds />
        <SeedsBenifits />
        <Products />
        <OrganicSpecies />

        <div className="pt-[80px] md:pt-[130px]">
          <SellingProducts />
        </div>

        <div className="pt-[80px] md:pt-[130px]">
          <Pulses />
        </div>

        <TrendingProducts />

        <div className="pt-[80px] sm:pt-[100px] md:pt-[130px]">
          <Testinomial />
        </div>

        <CustomerBenifits />
        <BlogSection />
        <OfferUpdate />
      </div>
    </>
  );
};

export default Home;
