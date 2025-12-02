import React, { useState, useMemo } from "react";
import { useLoaderData } from "react-router";
import MyContainer from "../components/MyContainer";
import GameCard from "./GameCard";

const Games = () => {
  const games = useLoaderData();
  const [sortOrder, setSortOrder] = useState("asc");

  const sortedGames = useMemo(() => {
    const gamesCopy = [...games];
    return sortOrder === "asc"
      ? gamesCopy.sort((a, b) => a.rating - b.rating)
      : gamesCopy.sort((a, b) => b.rating - a.rating);
  }, [games, sortOrder]);

  const handleSortChange = (e) => {
    setSortOrder(e.target.value);
  };

  return (
    <MyContainer>
      <div>
        <title>Games</title>

        {/* Header with Sort Options */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-5 gap-4">
          <h1 className="text-2xl font-semibold text-center md:text-left">
            All Games <span className="text-gray-500">({games.length})</span>
          </h1>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-3">
            <label htmlFor="sort-select" className="text-gray-700 font-medium">
              Sort by Rating:
            </label>

            <select
              id="sort-select"
              value={sortOrder}
              onChange={handleSortChange}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="asc">Low to High</option>
              <option value="desc">High to Low</option>
            </select>
          </div>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {sortedGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </div>
    </MyContainer>
  );
};

export default Games;
