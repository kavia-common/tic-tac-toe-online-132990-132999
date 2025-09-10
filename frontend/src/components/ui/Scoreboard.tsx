"use client";

import React from "react";
import type { PlayerMark } from "../Game";

type ScoreboardProps = {
  scores: { X: number; O: number; draws: number; games: number };
  onReset: () => void;
  highlight?: PlayerMark;
};

export const Scoreboard: React.FC<ScoreboardProps> = ({
  scores,
  onReset,
  highlight,
}) => {
  return (
    <div className="card p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold">Score</h3>
        <button className="btn btn-secondary" onClick={onReset} aria-label="Reset scores">
          Reset
        </button>
      </div>
      <div className="grid grid-cols-3 gap-2 text-center">
        <div className={`p-3 rounded-md border ${highlight === "X" ? "border-blue-500 bg-blue-50" : "border-slate-200"}`}>
          <div className="text-xs uppercase tracking-wide text-slate-500">X</div>
          <div className="text-2xl font-extrabold">{scores.X}</div>
        </div>
        <div className={`p-3 rounded-md border ${highlight === "O" ? "border-emerald-500 bg-emerald-50" : "border-slate-200"}`}>
          <div className="text-xs uppercase tracking-wide text-slate-500">O</div>
          <div className="text-2xl font-extrabold">{scores.O}</div>
        </div>
        <div className="p-3 rounded-md border border-slate-200">
          <div className="text-xs uppercase tracking-wide text-slate-500">Draws</div>
          <div className="text-2xl font-extrabold">{scores.draws}</div>
        </div>
      </div>
      <div className="text-center text-xs text-slate-500 mt-3">
        Games played: {scores.games}
      </div>
    </div>
  );
};
