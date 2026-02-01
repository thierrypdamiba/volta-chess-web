"use client";

import { useEffect, useState } from "react";
import { fetchGames } from "@/lib/api";

export default function GamesPage() {
  const [games, setGames] = useState<string[]>([]);

  useEffect(() => {
    fetchGames().then(setGames).catch(console.error);
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Game Replays</h1>
      {games.length === 0 ? (
        <p className="text-gray-400">No games found. Run a benchmark or play a game first.</p>
      ) : (
        <div className="grid gap-2">
          {games.map((g) => (
            <a
              key={g}
              href={`/games/${encodeURIComponent(g)}`}
              className="block border border-gray-800 rounded-lg p-3 hover:border-gray-600"
            >
              {g}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
