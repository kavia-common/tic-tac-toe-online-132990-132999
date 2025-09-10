import type { PlayerMark } from "@/components/Game";
import { calculateWinner, getAvailableMoves } from "./game";

/**
 * PUBLIC_INTERFACE
 * getAIMove
 * Returns the AI's chosen move index (0-8) for a given board state and AI mark.
 */
export function getAIMove(
  board: Array<PlayerMark | null>,
  aiMark: PlayerMark
): number | null {
  // Try to win in 1 move
  const winNow = findImmediateWin(board, aiMark);
  if (winNow !== null) return winNow;

  // Block opponent immediate win
  const blockNow = findImmediateWin(board, aiMark === "X" ? "O" : "X");
  if (blockNow !== null) return blockNow;

  // Otherwise run minimax to choose the optimal move
  const { move } = minimax(board, aiMark, aiMark, 0);
  return move;
}

function findImmediateWin(
  board: Array<PlayerMark | null>,
  mark: PlayerMark
): number | null {
  for (const idx of getAvailableMoves(board)) {
    const copy = [...board];
    copy[idx] = mark;
    if (calculateWinner(copy).winner === mark) {
      return idx;
    }
  }
  return null;
}

type ScoreResult = { score: number; move: number | null };

function minimax(
  board: Array<PlayerMark | null>,
  current: PlayerMark,
  ai: PlayerMark,
  depth: number
): ScoreResult {
  const { winner } = calculateWinner(board);
  if (winner === ai) return { score: 10 - depth, move: null };
  if (winner && winner !== ai) return { score: depth - 10, move: null };

  const moves = getAvailableMoves(board);
  if (moves.length === 0) return { score: 0, move: null }; // draw

  let best: ScoreResult = { score: current === ai ? -Infinity : Infinity, move: moves[0] };

  for (const m of moves) {
    const nextBoard = [...board];
    nextBoard[m] = current;

    const result = minimax(nextBoard, current === "X" ? "O" : "X", ai, depth + 1);

    if (current === ai) {
      if (result.score > best.score) best = { score: result.score, move: m };
    } else {
      if (result.score < best.score) best = { score: result.score, move: m };
    }
  }

  return best;
}
