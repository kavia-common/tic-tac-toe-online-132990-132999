"use client";

import React from "react";
import type { GameMode, PlayerMark } from "../Game";

type ControlsProps = {
  mode: GameMode;
  onModeChange: (mode: GameMode) => void;
  humanMark: PlayerMark;
  onHumanMarkChange: (mark: PlayerMark) => void;
};

export const Controls: React.FC<ControlsProps> = ({
  mode,
  onModeChange,
  humanMark,
  onHumanMarkChange,
}) => {
  return (
    <div className="card p-4">
      <h3 className="text-lg font-semibold mb-3">Settings</h3>

      <div className="mb-4">
        <div className="text-sm font-medium text-slate-700 mb-2">
          Mode
        </div>
        <div className="toggle-group" role="group" aria-label="Game mode">
          <button
            type="button"
            className="toggle-item"
            aria-pressed={mode === "pvp"}
            onClick={() => onModeChange("pvp")}
          >
            Player vs Player
          </button>
          <button
            type="button"
            className="toggle-item"
            aria-pressed={mode === "cpu"}
            onClick={() => onModeChange("cpu")}
          >
            Player vs Computer
          </button>
        </div>
      </div>

      <fieldset className="mb-2" disabled={mode !== "cpu"}>
        <legend className="text-sm font-medium text-slate-700 mb-2">
          Your mark (vs Computer)
        </legend>
        <div className="flex gap-2">
          <button
            type="button"
            className="btn btn-outline"
            aria-pressed={humanMark === "X"}
            onClick={() => onHumanMarkChange("X")}
            disabled={mode !== "cpu"}
          >
            X
          </button>
          <button
            type="button"
            className="btn btn-outline"
            aria-pressed={humanMark === "O"}
            onClick={() => onHumanMarkChange("O")}
            disabled={mode !== "cpu"}
          >
            O
          </button>
        </div>
        {mode !== "cpu" && (
          <p className="text-xs text-slate-500 mt-2">
            Switch to &quot;Player vs Computer&quot; to choose a mark.
          </p>
        )}
      </fieldset>

      <p className="text-xs text-slate-500 mt-3">
        Tip: In CPU mode, the computer plays optimally using minimax.
      </p>
    </div>
  );
};
