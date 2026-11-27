import React from "react";
import Navbar from "../Common/Navbar";
import { Outlet } from "react-router";

const MainLaouts = () => {
  return (
    <>
      <Navbar />
      <Outlet/>
      <footer className="text-center bg-amber-300">
        This is Footer
      </footer>
    </>
  );
};

export default MainLaouts;
