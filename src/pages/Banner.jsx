import React from "react";
import { motion } from "framer-motion";
import letPlay from "../assets/battle.jpg";
import { Link } from "react-router";

const Banner = () => {
  return (
    <div className="relative w-full h-[90vh] flex rounded-2xl items-center overflow-hidden">
      {/* Background */}
      <motion.div
        initial={{ scale: 1 }}
        animate={{ scale: 1.05 }}
        transition={{ duration: 15, repeat: Infinity, repeatType: "reverse" }}
        className="absolute  inset-0 bg-center bg-no-repeat bg-fixed bg-cover"
        style={{ backgroundImage: `url(${letPlay})` }}
      ></motion.div>
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Text */}
      <div className="relative z-10 text-white px-6 max-w-2xl ml-12 md:ml-24">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-extrabold text-[#00FFC6] drop-shadow-[0_0_15px_#00FFC6]"
        >
          Welcome to <span className="text-[#FF004D]">GameHub</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-6 text-lg md:text-2xl text-gray-200"
        >
          Explore the best indie games, support developers, and join a growing
          gaming community.
        </motion.p>

        <Link to={"/about"}>
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            className="mt-8 bg-[#FF004D] hover:bg-[#00FFC6] hover:text-black transition-all duration-300 px-8 py-3 rounded-lg text-lg font-semibold shadow-lg"
          >
            Explore Now
          </motion.button>
        </Link>
      </div>
    </div>
  );
};

export default Banner;
