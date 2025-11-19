import React from "react";
import Navbar from "../components/Navbar";
import { Outlet, useNavigate, useNavigation } from "react-router";
import Footer from "../components/Footer";
import LoadinSpinner from "../components/LoadinSpinner";

const Root = () => {
  const { state } = useNavigation();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="max-w-h-2xl w-full flex-1 py-25 ">
        {state == "loading" ? <LoadinSpinner /> : <Outlet />}
      </div>
      <Footer />
    </div>
  );
};

export default Root;
