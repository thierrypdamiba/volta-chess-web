"use client";

import { useEffect, useState } from "react";
import { fetchBenchmarks, startBenchmark, streamBenchmark } from "@/lib/api";
import type { BenchmarkListItem } from "@/lib/types";
import BenchmarkCard from "@/components/BenchmarkCard";

export default function Dashboard() {
  const [benchmarks, setBenchmarks] = useState<BenchmarkListItem[]>([]);
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState("");

  useEffect(() => {
    fetchBenchmarks().then(setBenchmarks).catch(console.error);
  }, []);

  const handleRun = async () => {
    setRunning(true);
    setProgress("Starting...");
    try {
      const { run_id } = await startBenchmark(5, 5);
      const es = streamBenchmark(run_id);
      es.onmessage = (e) => {
        const data = JSON.parse(e.data);
        if (data.done) {
          es.close();
          setRunning(false);
          setProgress("Done!");
          fetchBenchmarks().then(setBenchmarks);
        } else {
          setProgress(`Game ${data.game}: ${data.result} (${data.reason})`);
        }
      };
      es.onerror = () => {
        es.close();
        setRunning(false);
        setProgress("Connection lost");
      };
    } catch {
      setRunning(false);
      setProgress("Error starting benchmark");
    }
  };

  const latest = benchmarks[0];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Chess RAG Dashboard</h1>

      <div className="flex gap-4 mb-8">
        <button
          onClick={handleRun}
          disabled={running}
          className="px-4 py-2 bg-blue-700 rounded hover:bg-blue-600 disabled:opacity-50"
        >
          {running ? "Running..." : "Run Benchmark (5 games)"}
        </button>
        {progress && <p className="self-center text-sm text-gray-400">{progress}</p>}
      </div>

      {latest && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-3">Latest Benchmark</h2>
          <BenchmarkCard benchmark={latest} />
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <a href="/benchmarks" className="border border-gray-800 rounded-lg p-6 hover:border-gray-600 text-center">
          <p className="text-2xl font-bold">{benchmarks.length}</p>
          <p className="text-gray-400">Benchmarks</p>
        </a>
        <a href="/games" className="border border-gray-800 rounded-lg p-6 hover:border-gray-600 text-center">
          <p className="text-2xl font-bold">View</p>
          <p className="text-gray-400">Game Replays</p>
        </a>
      </div>
    </div>
  );
}
