"use client";

import { Chessboard } from "react-chessboard";

interface Props {
  fen: string;
  width?: number;
}

export default function ChessBoard({ fen, width = 400 }: Props) {
  return (
    <div style={{ width }}>
      <Chessboard
        options={{
          position: fen,
          allowDragging: false,
          darkSquareStyle: { backgroundColor: "#779952" },
          lightSquareStyle: { backgroundColor: "#edeed1" },
        }}
      />
    </div>
  );
}
