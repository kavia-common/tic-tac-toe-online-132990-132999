"use client";

import { useCallback, useMemo, useState } from "react";
import { calculateWinner, emptyBoard } from "@/utils/game";
import type { PlayerMark } from "@/components/Game";

type UseTicTacToe = {
  board: (PlayerMark | null)[];
  nextPlayer: PlayerMark;
  winner: PlayerMark | null;
  isDraw: boolean;
  play: (index: number) => void;
  canPlay: (index: number) => boolean;
  reset: () => void;
  winningLine: number[] | null;
  turnCount: number;
};

export function useTicTacToe(): UseTicTacToe {
  const [board, setBoard] = useState<(PlayerMark | null)[]>(emptyBoard());
  const [nextPlayer, setNextPlayer] = useState<PlayerMark>("X");
  const [turnCount, setTurnCount] = useState<number>(0);

  const { winner, line: winningLine } = useMemo(
    () => calculateWinner(board),
    [board]
  );
  const isDraw = useMemo(
    () => !winner && board.every((c) => c !== null),
    [winner, board]
  );

  const canPlay = useCallback(
    (index: number) => {
      return index >= 0 && index < 9 && board[index] === null && !winner && !isDraw;
    },
    [board, winner, isDraw]
  );

  const play = useCallback(
    (index: number) => {
      if (!canPlay(index)) return;
      setBoard((prev) => {
        const next = [...prev];
        next[index] = nextPlayer;
        return next;
      });
      setNextPlayer((p) => (p === "X" ? "O" : "X"));
      setTurnCount((c) => c + 1);
    },
    [canPlay, nextPlayer]
  );

  const reset = useCallback(() => {
    setBoard(emptyBoard());
    setNextPlayer("X");
    setTurnCount(0);
  }, []);

  return {
    board,
    nextPlayer,
    winner,
    isDraw,
    play,
    canPlay,
    reset,
    winningLine,
    turnCount,
  };
}
