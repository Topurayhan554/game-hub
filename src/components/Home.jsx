import React from "react";
import MyContainer from "./MyContainer";
import Banner from "../pages/Banner";
import GameSection from "../pages/GameSection";
import NewsLetter from "../pages/NewsLetter";
import { Link, useLoaderData } from "react-router";

const Home = () => {
  const games = useLoaderData();
  // console.log(games);

  const sortGames = [...games].sort((a, b) => b.ratings - a.ratings);
  const topGames = sortGames.slice(0, 3);

  return (
    <div>
      <MyContainer>
        {/* Banner Section */}
        <Banner />

        <h1 className="text-3xl font-semibold mt-10 mb-6 text-center md:text-left">
          Popular Games
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {topGames.map((game) => (
            <GameSection key={game.id} game={game}></GameSection>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center w-full my-12">
          <hr className="flex-grow border-t border-gray-400 w-full sm:w-auto" />
          <Link
            to={"/games"}
            className="mx-4 my-4 sm:my-0 px-6 py-2 bg-[#FF004D] hover:bg-amber-600 text-white font-semibold rounded-lg transition duration-300"
          >
            All Games
          </Link>
          <hr className="flex-grow border-t border-gray-400 w-full sm:w-auto" />
        </div>

        <NewsLetter />
      </MyContainer>
    </div>
  );
};

export default Home;
