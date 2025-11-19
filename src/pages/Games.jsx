import React from "react";
import { useLoaderData } from "react-router";
import MyContainer from "../components/MyContainer";
import GameCard from "./GameCard";

const Games = () => {
  const games = useLoaderData();
  // console.log(games);
  return (
    <MyContainer>
      <div>
        <title>Game</title>
        <h1 className="text-2xl font-semibold mb-5 text-center md:text-left">
          All Games <span className="text-gray-500">({games.length})</span>
        </h1>


        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {games.map((game) => (
            <GameCard key={game.id} game={game}></GameCard>
          ))}
        </div>
      </div>
    </MyContainer>
  );
};

export default Games;
