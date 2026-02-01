const API_BASE = process.env.NEXT_PUBLIC_API_URL
  ? `${process.env.NEXT_PUBLIC_API_URL}/api`
  : "/api/py";

export async function fetchBenchmarks() {
  const res = await fetch(`${API_BASE}/benchmarks`, { cache: "no-store" });
  return res.json();
}

export async function fetchBenchmark(filename: string) {
  const res = await fetch(`${API_BASE}/benchmarks/${filename}`, { cache: "no-store" });
  return res.json();
}

export async function startBenchmark(numGames: number, workers: number) {
  const res = await fetch(`${API_BASE}/benchmarks/run`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ num_games: numGames, workers }),
  });
  return res.json();
}

export function streamBenchmark(runId: string): EventSource {
  return new EventSource(`${API_BASE}/benchmarks/stream/${runId}`);
}

export async function fetchGames() {
  const res = await fetch(`${API_BASE}/games`, { cache: "no-store" });
  return res.json();
}

export async function fetchGame(filename: string) {
  const res = await fetch(`${API_BASE}/games/${filename}`, { cache: "no-store" });
  return res.json();
}
