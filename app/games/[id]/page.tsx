"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { fetchGame } from "@/lib/api";
import PGNReplay from "@/components/PGNReplay";

export default function GameReplayPage() {
  const params = useParams();
  const id = decodeURIComponent(params.id as string);
  const [pgn, setPgn] = useState<string | null>(null);

  useEffect(() => {
    fetchGame(id).then((data) => setPgn(data.pgn)).catch(console.error);
  }, [id]);

  if (pgn === null) return <p className="text-gray-400">Loading...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">{id}</h1>
      <PGNReplay pgn={pgn} />
    </div>
  );
}
