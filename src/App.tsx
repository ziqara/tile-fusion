import { useState } from "react";
import type { GameResult, Grid, Way } from "./core/types";
import { game, start } from "./core/game.ts";
import { PlayButtons } from "./components/PlayButtons.tsx";

function App() {
  const [startValue, setStartValue] = useState<string>("");
  const [gameResult, setGameResult] = useState<GameResult>({
    grid: [[]],
    status: "playing",
  });

  function move(way: Way) {
    if (gameResult.grid.length === 0 || gameResult.grid[0].length === 0) return;
    setGameResult(game(gameResult.grid, way));
  }

  return (
    <>
      <input
        placeholder="Введите размер поля"
        value={startValue}
        onChange={(e) => setStartValue(e.target.value)}
      />

      <button
        onClick={() => {
          const s: Grid = start(Number(startValue));
          setGameResult({ grid: s, status: "playing" });
        }}
      >
        Начать игру
      </button>

      <PlayButtons onMove={move} />

      <ul>
        {gameResult.grid.map((row, i) => (
          <li className="rows" key={i}>
            {row.map((cell, j) => (
              <span key={j} className="cells">
                {cell}
              </span>
            ))}
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
