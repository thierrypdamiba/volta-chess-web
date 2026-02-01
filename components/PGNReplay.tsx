"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Chess } from "chess.js";
import ChessBoard from "./ChessBoard";

interface Props {
  pgn: string;
}

export default function PGNReplay({ pgn }: Props) {
  const [moveIndex, setMoveIndex] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1000);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const game = useRef(new Chess());
  const moves = useRef<string[]>([]);
  const fens = useRef<string[]>([]);

  // Parse PGN once
  useEffect(() => {
    const g = new Chess();
    g.loadPgn(pgn);
    const history = g.history();
    moves.current = history;

    // Build FEN array
    const fenArr: string[] = ["rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"];
    const g2 = new Chess();
    for (const m of history) {
      g2.move(m);
      fenArr.push(g2.fen());
    }
    fens.current = fenArr;
    setMoveIndex(-1);
    setPlaying(false);
  }, [pgn]);

  const currentFen = fens.current[moveIndex + 1] || fens.current[0] || "start";

  const next = useCallback(() => {
    setMoveIndex((i) => Math.min(i + 1, moves.current.length - 1));
  }, []);

  const prev = useCallback(() => {
    setMoveIndex((i) => Math.max(i - 1, -1));
  }, []);

  useEffect(() => {
    if (playing) {
      intervalRef.current = setInterval(() => {
        setMoveIndex((i) => {
          if (i >= moves.current.length - 1) {
            setPlaying(false);
            return i;
          }
          return i + 1;
        });
      }, speed);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [playing, speed]);

  // Parse headers
  const headerGame = new Chess();
  headerGame.loadPgn(pgn);
  const headers = headerGame.header();

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      <div>
        <ChessBoard fen={currentFen} width={420} />
        <div className="flex items-center gap-2 mt-3">
          <button onClick={() => setMoveIndex(-1)} className="px-2 py-1 bg-gray-800 rounded hover:bg-gray-700">|&lt;</button>
          <button onClick={prev} className="px-2 py-1 bg-gray-800 rounded hover:bg-gray-700">&lt;</button>
          <button
            onClick={() => setPlaying(!playing)}
            className="px-3 py-1 bg-blue-700 rounded hover:bg-blue-600"
          >
            {playing ? "Pause" : "Play"}
          </button>
          <button onClick={next} className="px-2 py-1 bg-gray-800 rounded hover:bg-gray-700">&gt;</button>
          <button onClick={() => setMoveIndex(moves.current.length - 1)} className="px-2 py-1 bg-gray-800 rounded hover:bg-gray-700">&gt;|</button>
          <input
            type="range"
            min={200}
            max={2000}
            step={100}
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="ml-2"
            title={`${speed}ms per move`}
          />
        </div>
      </div>
      <div className="flex-1">
        <div className="mb-4 text-sm text-gray-400">
          <p><strong>White:</strong> {headers.White} &nbsp; <strong>Black:</strong> {headers.Black}</p>
          <p><strong>Result:</strong> {headers.Result} &nbsp; <strong>Termination:</strong> {headers.Termination}</p>
        </div>
        <div className="flex flex-wrap gap-1 max-h-96 overflow-y-auto">
          {moves.current.map((m, i) => (
            <button
              key={i}
              onClick={() => setMoveIndex(i)}
              className={`px-1.5 py-0.5 text-sm rounded ${
                i === moveIndex ? "bg-blue-600 text-white" : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
            >
              {i % 2 === 0 ? `${Math.floor(i / 2) + 1}. ` : ""}
              {m}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
