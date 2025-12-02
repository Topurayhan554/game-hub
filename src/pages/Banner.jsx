import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { motion } from "framer-motion";

const Banner = () => {
  const images = [
    "https://i.pinimg.com/1200x/54/7c/a0/547ca02054c05ccf8e7e077d1df8b7d3.jpg",
    "https://i.pinimg.com/1200x/46/99/9c/46999ca1f628c8823f30f866b2cf19c0.jpg",
    "https://i.pinimg.com/1200x/8a/16/f8/8a16f8ca66c376794d96cca5f04dc428.jpg",
  ];

  return (
    <div className="relative h-[75vh] w-full overflow-hidden bg-gray-900 rounded-2xl">
      {/* Swiper */}
      <Swiper
        modules={[Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        loop={true}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        className="w-full h-full"
      >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-full">
              <img
                src={img}
                alt={`Slide ${index + 1}`}
                className="w-full h-full object-cover "
              />
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black/40 "></div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="absolute inset-0 flex items-center justify-center z-10">
        <div className="text-center text-white px-4 max-w-4xl">
          <motion.h1
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            Welcome to GameHub
          </motion.h1>

          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-xl md:text-2xl mb-8 text-gray-200"
          >
            Explore the best indie games, support developers, and join a growing
            gaming community.
          </motion.p>

          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors duration-300"
          >
            Explore Now
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
