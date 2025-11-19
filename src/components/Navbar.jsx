import React, { useContext } from "react";
import MyLink from "./MyLink";
import { Link } from "react-router";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";
import LoadinSpinner from "./LoadinSpinner";
import { BounceLoader, RingLoader } from "react-spinners";
import MyContainer from "./MyContainer";

import userImg from "../assets/user.jpg";

const Navbar = () => {
  const { user, setUser, loading, signOutFunc } = useContext(AuthContext);

  const links = (
    <>
      <li>
        <MyLink to={"/"}>Home</MyLink>
      </li>
      <li>
        <MyLink to={"/games"}>Games</MyLink>
      </li>
      <li>
        <MyLink to={"/top-rated"}>Top Rated</MyLink>
      </li>

      <li>
        <MyLink to={"/about"}>About</MyLink>
      </li>
    </>
  );
  // console.log(user?.email);

  const handleSignout = () => {
    signOutFunc()
      .then(() => {
        toast.success("LogOut Successful");
        setUser(null);
      })
      .catch((e) => {
        toast.error(e.message);
      });
  };

  return (
    <div className="bg-[#0D0D0D] text-white fixed top-0 left-0 z-[999] w-full ">
      <MyContainer>
        <div className="navbar shadow-sm">
          <div className="navbar-start">
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost lg:hidden"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {" "}
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />{" "}
                </svg>
              </div>
              <ul
                tabIndex="-1"
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
              >
                {links}
              </ul>
            </div>

            <div className="flex items-center gap-1">
              <a className="btn btn-ghost text-xl">GameHub</a>
              <Link to={"/"}>
                <img
                  width="30"
                  height="30"
                  src="https://img.icons8.com/fluency/48/ps-controller.png"
                  alt="ps-controller"
                />
              </Link>
            </div>
          </div>
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1">{links}</ul>
          </div>
          <div className="navbar-end">
            {loading ? (
              <RingLoader />
            ) : user ? (
              <div className="text-center space-y-3">
                <button
                  className=""
                  popoverTarget="popover-1"
                  style={
                    { anchorName: "--anchor-1" } /* as React.CSSProperties */
                  }
                >
                  <img
                    src={user?.photoURL || "https://via.placeholder.com/88"}
                    className="h-[50px] w-[50px] rounded-full mx-auto"
                    alt=""
                  />
                </button>

                <div
                  className="dropdown dropdown-left menu w-52 rounded-box bg-[#FF004D] text-white shadow-sm"
                  popover="auto"
                  id="popover-1"
                  style={
                    {
                      positionAnchor: "--anchor-1",
                    } /* as React.CSSProperties */
                  }
                >
                  <h2 className="text-xl font-semibold">{user?.displayName}</h2>
                  <p className="my-2">
                    <Link
                      to={"/profile"}
                      className="font-bold text-black p-1 rounded-md hover:bg-cyan-300 "
                    >
                      Profile Update
                    </Link>
                  </p>
                  <button onClick={handleSignout} className="btn btn-primary">
                    LogOut
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <img className="w-[35px] rounded-full " src={userImg} alt="" />

                <Link
                  to="/login"
                  className="bg-gradient-to-r from-purple-600 to-purple-800 text-white px-5 py-2 rounded-md font-semibold shadow-md hover:from-purple-700 transition-all duration-300"
                >
                  Login
                </Link>
              </div>
            )}
          </div>
        </div>
      </MyContainer>
    </div>
  );
};

export default Navbar;
