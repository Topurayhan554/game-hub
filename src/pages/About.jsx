import React from "react";
import { motion } from "framer-motion";
import aboutImg from "../assets/abo.jpg";
import MyContainer from "../components/MyContainer";

const About = () => {
  return (
    <MyContainer>
      <title>About</title>
      <div className="min-h-screen bg-gray-800 rounded-2xl text-white py-16 px-5">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 h-full"
          >
            <motion.img
              src={aboutImg}
              alt="About GameHub"
              className="rounded-2xl shadow-2xl w-full object-cover"
              animate={{
                y: [0, -15, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:w-1/2 space-y-5"
          >
            <h1 className="text-4xl font-bold text-indigo-400 mb-3">
              About GameHub
            </h1>

            <p className="text-gray-300 leading-relaxed">
              <span className="text-indigo-400 font-semibold">GameHub</span> is
              a vibrant online library where gamers can discover, explore, and
              support creative indie game developers. Our mission is to bring
              together players and creators through an engaging, user-friendly
              platform that celebrates gaming innovation.
            </p>

            <p className="text-gray-300 leading-relaxed">
              Users can browse games by category, view ratings, learn about
              developers, and even download their favorite titles — all in one
              place. Whether you're a hardcore gamer or an indie developer,
              GameHub has something for you.
            </p>

            <div>
              <h2 className="text-2xl font-semibold text-indigo-400 mt-6 mb-3">
                Key Features
              </h2>
              <ul className="space-y-2 text-gray-300 list-disc pl-5">
                <li>🎮 Browse top-rated indie games</li>
                <li>⭐ Explore detailed game information</li>
                <li>🔐 Secure Firebase authentication</li>
                <li>🧠 Personalized user profile</li>
                <li>💌 Subscribe to newsletters</li>
                <li>⚡ Smooth animations with Framer Motion</li>
              </ul>
            </div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="mt-6"
            >
              <p className="text-gray-400">
                Developed with ❤️ by{" "}
                <span className="text-indigo-400 font-semibold">Topu</span>
              </p>
              <p className="text-sm text-gray-500">
                Built using React, Tailwind CSS & Firebase
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </MyContainer>
  );
};

export default About;
