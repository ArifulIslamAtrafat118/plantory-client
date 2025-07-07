import React from "react";
import { Link } from "react-router";
import Banner from "../../components/Banner/Banner";
import FeaturedGardeners from "../../components/FeaturedGardeners/FeaturedGardeners";
import TopTrendingTips from "../../components/TopTrendingTips";

function Home() {
  return (
    <>
        <Banner/>
        <FeaturedGardeners/>
        <TopTrendingTips/>
     
    </>
  );
}

export default Home;
