import React from "react";
import { Link } from "react-router";

const GameCard = ({ game }) => {
  const { coverPhoto, title, developer, ratings } = game;

  return (
    <div className="mt-6 space-y-3 ">
      <title>Game Card</title>

      <div className="bg-[#1A1A1A] rounded-2xl overflow-hidden transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
        <img
          className="h-[200px] sm:h-[220px] md:h-[250px] w-full object-cover"
          src={coverPhoto}
          alt="game-image"
        />

        <div className="py-3 px-4 sm:px-5">
          <h2 className="text-lg sm:text-xl font-semibold text-white">
            {title}
          </h2>

          <div className="flex flex-wrap items-center gap-4 sm:gap-5 text-gray-400 font-semibold mt-2">
            <div className="flex items-center gap-2">
              <img
                width="18"
                height="18"
                src="https://img.icons8.com/fluency/48/star--v1.png"
                alt="star--v1"
              />
              <p>{ratings}</p>
            </div>
            <h3 className="truncate">{developer}</h3>
          </div>

          <Link
            to={`/games/${game.id}`}
            className="block text-center bg-[#FF004D] hover:bg-amber-600 mt-3 text-base sm:text-lg py-2 rounded-lg w-full transition-colors duration-300"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default GameCard;
