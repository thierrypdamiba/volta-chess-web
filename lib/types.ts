export interface GameResult {
  result: string;
  reason: string;
  moves: number;
  avg_sunfish_ms: number;
  avg_retrieval_ms: number;
  hits: number;
  misses: number;
  pgn: string;
}

export interface BenchmarkSummary {
  sunfish_wins: number;
  retrieval_wins: number;
  draws: number;
  avg_moves: number;
  avg_sunfish_ms: number;
  avg_retrieval_ms: number;
  total_hits: number;
  total_misses: number;
  hit_rate_pct: number;
}

export interface Benchmark {
  timestamp: string;
  mode: string;
  num_games: number;
  workers: number;
  summary: BenchmarkSummary;
  games: GameResult[];
}

export interface BenchmarkListItem {
  filename: string;
  timestamp: string;
  num_games: number;
  summary: BenchmarkSummary;
}
