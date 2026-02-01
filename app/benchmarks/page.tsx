"use client";

import { useEffect, useState } from "react";
import { fetchBenchmarks, startBenchmark, streamBenchmark } from "@/lib/api";
import type { BenchmarkListItem } from "@/lib/types";
import BenchmarkCard from "@/components/BenchmarkCard";

export default function BenchmarksPage() {
  const [benchmarks, setBenchmarks] = useState<BenchmarkListItem[]>([]);
  const [numGames, setNumGames] = useState(5);
  const [workers, setWorkers] = useState(5);
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState<string[]>([]);

  useEffect(() => {
    fetchBenchmarks().then(setBenchmarks).catch(console.error);
  }, []);

  const handleRun = async () => {
    setRunning(true);
    setProgress(["Starting benchmark..."]);
    try {
      const { run_id } = await startBenchmark(numGames, workers);
      const es = streamBenchmark(run_id);
      es.onmessage = (e) => {
        const data = JSON.parse(e.data);
        if (data.done) {
          es.close();
          setRunning(false);
          setProgress((p) => [...p, "Benchmark complete!"]);
          fetchBenchmarks().then(setBenchmarks);
        } else {
          setProgress((p) => [...p, `Game ${data.game}: ${data.result} (${data.reason})`]);
        }
      };
      es.onerror = () => {
        es.close();
        setRunning(false);
      };
    } catch {
      setRunning(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Benchmarks</h1>

      <div className="border border-gray-800 rounded-lg p-4 mb-8">
        <h2 className="font-semibold mb-3">Run New Benchmark</h2>
        <div className="flex gap-4 items-end flex-wrap">
          <label className="block">
            <span className="text-sm text-gray-400">Games</span>
            <input
              type="number"
              min={1}
              max={50}
              value={numGames}
              onChange={(e) => setNumGames(Number(e.target.value))}
              className="block w-20 mt-1 px-2 py-1 bg-gray-800 border border-gray-700 rounded"
            />
          </label>
          <label className="block">
            <span className="text-sm text-gray-400">Workers</span>
            <input
              type="number"
              min={1}
              max={20}
              value={workers}
              onChange={(e) => setWorkers(Number(e.target.value))}
              className="block w-20 mt-1 px-2 py-1 bg-gray-800 border border-gray-700 rounded"
            />
          </label>
          <button
            onClick={handleRun}
            disabled={running}
            className="px-4 py-2 bg-blue-700 rounded hover:bg-blue-600 disabled:opacity-50"
          >
            {running ? "Running..." : "Start"}
          </button>
        </div>
        {progress.length > 0 && (
          <div className="mt-3 text-sm text-gray-400 max-h-40 overflow-y-auto">
            {progress.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        )}
      </div>

      <div className="grid gap-3">
        {benchmarks.map((b) => (
          <BenchmarkCard key={b.filename} benchmark={b} />
        ))}
      </div>
    </div>
  );
}
