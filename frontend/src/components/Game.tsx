"use client";

import React, { useMemo, useState } from "react";
import { Board } from "./ui/Board";
import { Controls } from "./ui/Controls";
import { Scoreboard } from "./ui/Scoreboard";
import { useTicTacToe } from "@/hooks/useTicTacToe";
import { getAIMove } from "@/utils/ai";

export type PlayerMark = "X" | "O";
export type GameMode = "pvp" | "cpu";

export default function Game() {
  const [mode, setMode] = useState<GameMode>("cpu");
  const [humanMark, setHumanMark] = useState<PlayerMark>("X");
  const {
    board,
    nextPlayer,
    winner,
    isDraw,
    play,
    reset,
    canPlay,
    winningLine,
    turnCount,
  } = useTicTacToe();

  // Score tracking (in-session)
  const [scores, setScores] = useState({
    X: 0,
    O: 0,
    draws: 0,
    games: 0,
  });

  const currentStatus = useMemo(() => {
    if (winner) return `${winner} wins!`;
    if (isDraw) return "It's a draw.";
    return `Turn: ${nextPlayer}`;
  }, [winner, isDraw, nextPlayer]);

  const cpuMark: PlayerMark = humanMark === "X" ? "O" : "X";
  const isCpuTurn = mode === "cpu" && nextPlayer === cpuMark && !winner && !isDraw;

  // Handle a player move
  const handlePlay = (index: number) => {
    if (!canPlay(index)) return;
    play(index);
  };

  // Update scores after end of game
  React.useEffect(() => {
    if (winner || isDraw) {
      setScores((prev) => {
        const next = { ...prev, games: prev.games + 1 };
        if (winner === "X") next.X += 1;
        else if (winner === "O") next.O += 1;
        else if (isDraw) next.draws += 1;
        return next;
      });
    }
  }, [winner, isDraw]);

  // CPU move effect
  React.useEffect(() => {
    if (!isCpuTurn) return;
    // small delay for better UX
    const t = setTimeout(() => {
      const move = getAIMove(board, cpuMark);
      if (move !== null) {
        play(move);
      }
    }, 450);
    return () => clearTimeout(t);
  }, [isCpuTurn, board, cpuMark, play]);

  const onNewGame = () => {
    reset();
  };

  const onResetScores = () => {
    setScores({ X: 0, O: 0, draws: 0, games: 0 });
    reset();
  };

  const onModeChange = (m: GameMode) => {
    setMode(m);
    reset();
  };

  const onMarkChange = (m: PlayerMark) => {
    setHumanMark(m);
    reset();
  };

  // A11y status text is announced directly via role="status" below.

  return (
    <div className="card p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row gap-6">
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xl font-bold">Game</h2>
            <button
              className="btn btn-secondary"
              onClick={onNewGame}
              aria-label="Start a new game"
            >
              New game
            </button>
          </div>

          <div className="status" role="status" aria-live="polite">
            <p className="status-strong">{currentStatus}</p>
            <p className="mt-1">
              {winner || isDraw ? "Tap New game to play again." : "Make a move."}
            </p>
          </div>

          <div className="mt-4">
            <Board
              board={board}
              winningLine={winningLine}
              disabled={Boolean(winner || isDraw) || (mode === "cpu" && nextPlayer === cpuMark)}
              onPlay={handlePlay}
            />
          </div>

          <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
            <span>Moves: {turnCount}</span>
            {winningLine && (
              <span>Winning line: {winningLine.join(", ")}</span>
            )}
          </div>
        </div>

        <div className="w-full sm:w-80">
          <Controls
            mode={mode}
            onModeChange={onModeChange}
            humanMark={humanMark}
            onHumanMarkChange={onMarkChange}
          />

          <div className="mt-6">
            <Scoreboard
              scores={scores}
              onReset={onResetScores}
              highlight={winner ?? undefined}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
