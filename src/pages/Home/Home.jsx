import React from "react";
import { Link } from "react-router";

function Home() {
  return (
    <>
      <div className="h-[100vh]">this is home</div>

      <Link to="/auth/sign-up"><button className="btn bg-red-300 text-xl">Sign UP</button></Link>
    </>
  );
}

export default Home;
