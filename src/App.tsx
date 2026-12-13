import { useState } from "react";
import type { GameResult, Way } from "./core/types";
import { game, start } from "./core/game.ts";
import { PlayButtons } from "./components/PlayButtons.tsx";
import { StartScreen } from "./components/StartScreen.tsx";

function App() {
  const [gameResult, setGameResult] = useState<GameResult>({
    grid: [[]],
    status: "playing",
  });

  const notStarted =
    gameResult.grid.length === 0 || gameResult.grid[0].length === 0;

  function move(way: Way) {
    if (notStarted) return;
    setGameResult(game(gameResult.grid, way));
  }

  function startGame(size: number) {
    setGameResult({ grid: start(size), status: "playing" });
  }

  function resetGame() {
    setGameResult({
      grid: [[]],
      status: "playing",
    });
  }

  return (
    <>
      {notStarted && <StartScreen onStart={startGame} />}
      {!notStarted && <button onClick={() => resetGame()}>Заново</button>}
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
