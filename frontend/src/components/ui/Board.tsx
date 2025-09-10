"use client";

import React from "react";
import type { PlayerMark } from "../Game";

type BoardProps = {
  board: Array<PlayerMark | null>;
  onPlay: (index: number) => void;
  disabled?: boolean;
  winningLine?: number[] | null;
};

function Square({
  value,
  onClick,
  disabled,
  highlight,
  index,
}: {
  value: PlayerMark | null;
  onClick: () => void;
  disabled?: boolean;
  highlight?: boolean;
  index: number;
}) {
  return (
    <button
      className={`square ${highlight ? "ring-2 ring-blue-500" : ""}`}
      onClick={onClick}
      disabled={disabled || value !== null}
      aria-label={`Square ${index + 1}${value ? `, ${value}` : ""}`}
    >
      <span
        className={
          value === "X"
            ? "text-blue-600 drop-shadow-sm"
            : value === "O"
            ? "text-emerald-600 drop-shadow-sm"
            : ""
        }
      >
        {value}
      </span>
    </button>
  );
}

export const Board: React.FC<BoardProps> = ({
  board,
  onPlay,
  disabled = false,
  winningLine,
}) => {
  return (
    <div className="board" role="grid" aria-label="Tic Tac Toe board">
      {board.map((cell, idx) => {
        const isHighlighted = Boolean(winningLine?.includes(idx));
        return (
          <Square
            key={idx}
            value={cell}
            onClick={() => onPlay(idx)}
            disabled={disabled}
            highlight={isHighlighted}
            index={idx}
          />
        );
      })}
    </div>
  );
};
