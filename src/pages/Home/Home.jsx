import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import Banner from "../../components/Banner/Banner";
import FeaturedGardeners from "../../components/FeaturedGardeners/FeaturedGardeners";
import TopTrendingTips from "../../components/TopTrendingTips";
import LatestBlog from "../../components/LatestBlog";
import StatsOverview from "../../components/StatsOverview";

function Home() {
  const [stats, setStats] = useState([])
  useEffect(()=>{
    fetch("https://plantory-server.vercel.app/site-stats").then(res=>res.json()).then(data=>setStats(data));
  }, []);
  return (
    <>
      <Banner />
      <TopTrendingTips />
      <StatsOverview  stats={stats}/>
      <FeaturedGardeners />
      <LatestBlog />
    </>
  );
}

export default Home;
