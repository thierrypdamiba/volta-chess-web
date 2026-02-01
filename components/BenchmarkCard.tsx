"use client";

import type { BenchmarkListItem } from "@/lib/types";

interface Props {
  benchmark: BenchmarkListItem;
}

export default function BenchmarkCard({ benchmark }: Props) {
  const s = benchmark.summary;
  const total = s.sunfish_wins + s.retrieval_wins + s.draws;
  const wPct = total ? (s.sunfish_wins / total) * 100 : 0;
  const dPct = total ? (s.draws / total) * 100 : 0;
  const lPct = total ? (s.retrieval_wins / total) * 100 : 0;

  return (
    <a
      href={`/benchmarks/${benchmark.filename}`}
      className="block border border-gray-800 rounded-lg p-4 hover:border-gray-600 transition-colors"
    >
      <div className="flex justify-between items-start mb-2">
        <div>
          <p className="text-sm text-gray-400">{new Date(benchmark.timestamp).toLocaleString()}</p>
          <p className="font-semibold">{benchmark.num_games} games</p>
        </div>
        <span className="text-sm bg-gray-800 px-2 py-1 rounded">
          {s.hit_rate_pct}% hit rate
        </span>
      </div>
      {/* W/D/L bar */}
      <div className="flex h-3 rounded overflow-hidden mb-2">
        <div style={{ width: `${wPct}%` }} className="bg-green-500" title={`Sunfish: ${s.sunfish_wins}`} />
        <div style={{ width: `${dPct}%` }} className="bg-gray-500" title={`Draws: ${s.draws}`} />
        <div style={{ width: `${lPct}%` }} className="bg-red-500" title={`Retrieval: ${s.retrieval_wins}`} />
      </div>
      <div className="flex gap-4 text-xs text-gray-400">
        <span>W {s.sunfish_wins}</span>
        <span>D {s.draws}</span>
        <span>L {s.retrieval_wins}</span>
        <span>{s.avg_moves} avg moves</span>
      </div>
    </a>
  );
}
