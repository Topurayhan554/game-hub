import React from "react";
import { useLoaderData } from "react-router";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import MyContainer from "../../components/MyContainer";

const TopRated = () => {
  const games = useLoaderData();

  const topGames = [...games].sort((a, b) => b.ratings - a.ratings);

  return (
    <MyContainer>
      <title>Top Rated</title>
      <div className="text-white py-10 px-4">
        <h1 className="text-4xl font-extrabold mb-10 text-center text-yellow-400">
          🌟 Top Rated Games 🌟
        </h1>

        <div className="relative max-w-6xl mx-auto bg-gray-900/60 p-6 rounded-2xl shadow-xl">
          <Swiper
            spaceBetween={20}
            slidesPerView={3}
            loop={true}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              el: ".custom-pagination",
            }}
            breakpoints={{
              0: { slidesPerView: 1 },
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            modules={[Autoplay, Pagination]}
            className="overflow-hidden"
          >
            {topGames.map((game) => (
              <SwiperSlide key={game.id}>
                <div className="bg-gray-800/80 border border-gray-200 rounded-2xl shadow-xl flex flex-col items-center overflow-hidden transition-transform duration-500 hover:scale-105">
                  <img
                    src={game.coverPhoto}
                    alt={game.title}
                    className="w-full h-[400px] object-cover rounded-t-2xl shadow-lg"
                  />
                  <div className="flex flex-col items-center p-6 mb-5">
                    <h2 className="text-2xl font-semibold">{game.title}</h2>
                    <p className="text-yellow-400 mt-1 text-lg">
                      ⭐ Rating: {game.ratings}
                    </p>
                    <a
                      href="#"
                      className="mt-4 inline-block bg-yellow-500 text-black px-6 py-2 rounded-lg font-semibold hover:bg-yellow-400 transition-colors duration-300"
                    >
                      Download Now
                    </a>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="custom-pagination mt-6 flex justify-center"></div>
        </div>
      </div>
    </MyContainer>
  );
};

export default TopRated;
