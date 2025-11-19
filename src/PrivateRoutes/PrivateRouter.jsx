import React, { use } from "react";
import { AuthContext } from "../context/AuthContext";
import { Navigate, useLocation } from "react-router";
import LoadinSpinner from "../components/LoadinSpinner";

const PrivateRouter = ({ children }) => {
  const { user, loading } = use(AuthContext);

  const location = useLocation();

  if (loading) {
    return <LoadinSpinner />;
  }

  if (!user) {
    return <Navigate to={"/login"} state={location.pathname} />;
  }

  return <div>{children}</div>;
};

export default PrivateRouter;
