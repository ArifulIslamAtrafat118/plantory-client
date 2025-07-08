import React from "react";
import { Link } from "react-router";
import Banner from "../../components/Banner/Banner";
import FeaturedGardeners from "../../components/FeaturedGardeners/FeaturedGardeners";
import TopTrendingTips from "../../components/TopTrendingTips";
import LatestBlog from "../../components/LatestBlog";

function Home() {
  return (
    <>
        <Banner/>      
        <TopTrendingTips/>
        <FeaturedGardeners/>
        <LatestBlog/>
     
    </>
  );
}

export default Home;
