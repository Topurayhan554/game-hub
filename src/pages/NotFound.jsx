import React from "react";
import notFound from "../assets/notFound.jpg";

const NotFound = () => {
  return (
    <div className="flex items-center justify-center ">
      <title>Not Found</title>
      <img className="rounded-2xl" src={notFound} alt="" />
    </div>
  );
};

export default NotFound;
