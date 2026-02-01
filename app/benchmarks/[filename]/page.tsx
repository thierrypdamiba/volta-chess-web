"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { fetchBenchmark } from "@/lib/api";
import type { Benchmark } from "@/lib/types";
import PGNReplay from "@/components/PGNReplay";

export default function BenchmarkDetailPage() {
  const params = useParams();
  const filename = params.filename as string;
  const [benchmark, setBenchmark] = useState<Benchmark | null>(null);
  const [selectedGame, setSelectedGame] = useState<number | null>(null);

  useEffect(() => {
    fetchBenchmark(filename).then(setBenchmark).catch(console.error);
  }, [filename]);

  if (!benchmark) return <p className="text-gray-400">Loading...</p>;

  const s = benchmark.summary;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Benchmark Detail</h1>
      <p className="text-sm text-gray-400 mb-6">
        {new Date(benchmark.timestamp).toLocaleString()} &mdash; {benchmark.num_games} games
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <Stat label="Sunfish Wins" value={s.sunfish_wins} />
        <Stat label="Retrieval Wins" value={s.retrieval_wins} />
        <Stat label="Draws" value={s.draws} />
        <Stat label="Hit Rate" value={`${s.hit_rate_pct}%`} />
        <Stat label="Avg Moves" value={s.avg_moves} />
        <Stat label="Avg Sunfish ms" value={s.avg_sunfish_ms} />
        <Stat label="Avg Retrieval ms" value={s.avg_retrieval_ms} />
      </div>

      <h2 className="text-xl font-semibold mb-3">Games</h2>
      <div className="grid gap-2 mb-6">
        {benchmark.games.map((g, i) => (
          <button
            key={i}
            onClick={() => setSelectedGame(selectedGame === i ? null : i)}
            className={`text-left border rounded-lg p-3 transition-colors ${
              selectedGame === i ? "border-blue-500 bg-gray-900" : "border-gray-800 hover:border-gray-600"
            }`}
          >
            <span className="font-mono">Game {i + 1}</span>
            <span className="mx-2 text-gray-400">|</span>
            <span>{g.result}</span>
            <span className="mx-2 text-gray-400">|</span>
            <span className="text-gray-400">{g.reason}</span>
            <span className="mx-2 text-gray-400">|</span>
            <span className="text-gray-400">{g.moves} moves</span>
          </button>
        ))}
      </div>

      {selectedGame !== null && benchmark.games[selectedGame] && (
        <div className="border border-gray-800 rounded-lg p-4">
          <PGNReplay pgn={benchmark.games[selectedGame].pgn} />
        </div>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="bg-gray-900 rounded-lg p-3">
      <p className="text-xs text-gray-400">{label}</p>
      <p className="text-lg font-semibold">{value}</p>
    </div>
  );
}
