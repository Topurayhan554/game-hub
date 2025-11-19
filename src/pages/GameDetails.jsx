import React, { useState } from "react";
import { Link, useLoaderData, useParams } from "react-router";
import MyContainer from "../components/MyContainer";

import { toast } from "react-toastify";

const GameDetails = () => {
  const { id } = useParams();
  const games = useLoaderData();

  const [isTrue, setTrue] = useState(false);

  const game = games.find((g) => g.id === id);
  // console.log(game);

  const { coverPhoto, title, developer, description, ratings } = game;

  //   handle installed
  const handleInstalled = () => {
    setTrue(true);
    toast(`Yahoo! ${title} installed successful`);
  };

  return (
    <MyContainer>
      <title>Game Details</title>
      <div className="bg-gradient-to-br from-purple-950 via-[#141414] to-black rounded-2xl p-6 md:p-10 mt-10 text-white shadow-[0_0_25px_rgba(168,85,247,0.3)]">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <img
            className="rounded-2xl w-full md:w-[380px] h-[250px] object-cover shadow-lg hover:scale-105 transition-transform duration-500"
            src={coverPhoto}
            alt={title}
          />

          {/* Details */}
          <div className="flex-1 space-y-4">
            <h1 className="text-3xl font-bold text-purple-400">{title}</h1>
            <p className="text-gray-400 font-medium">Developer: {developer}</p>

            <div className="flex items-center gap-2">
              <img
                width="22"
                height="22"
                src="https://img.icons8.com/fluency/48/star--v1.png"
                alt="star"
              />
              <p className="font-semibold text-yellow-400">{ratings}</p>
            </div>

            <p className="text-gray-300 leading-7">{description}</p>

            <div>
              <button
                onClick={handleInstalled}
                disabled={isTrue}
                className={`mt-5  hover:from-[#ff1f6b]  transition-all duration-300 text-white font-semibold px-6 py-2 rounded-md shadow-md hover:shadow-lg
                ${
                  isTrue
                    ? "bg-gradient-to-r from-[#FF004D] to-[#ff8c00] hover:scale-105"
                    : "hover:scale-105 bg-[#FF004D]"
                }`}
              >
                {isTrue ? "Installed" : "Install"}
              </button>

              <Link
                to={"/games"}
                className="btn ml-3 bg-[#ff7b00] hover:scale-105 "
              >
                Back
              </Link>
            </div>
          </div>
        </div>
      </div>
    </MyContainer>
  );
};

export default GameDetails;
