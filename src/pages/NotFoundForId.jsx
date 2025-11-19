import React from "react";
import notFoundId from "../assets/notFoundForid.jpg";

const NotFoundForId = () => {
  return (
    <div className="flex items-center justify-center ">
      <title>Not Found</title>
      <img className="rounded-2xl" src={notFoundId} alt="" />
    </div>
  );
};

export default NotFoundForId;
