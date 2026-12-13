import { useState } from "react";
import type { GameResult, Way } from "./core/types";
import { game, start } from "./core/game.ts";
import { PlayButtons } from "./components/PlayButtons.tsx";
import { ChoiceButtons } from "./components/ChoiceButtons.tsx";
import { MainGrid } from "./components/MainGrid.tsx";
import { StartScreen } from "./components/StartScreen.tsx";

function App() {
  const [gameResult, setGameResult] = useState<GameResult>({
    grid: [[]],
    status: "playing",
  });

  const [showSizes, setShowSizes] = useState<boolean>(false);

  const notStarted =
    gameResult.grid.length === 0 || gameResult.grid[0].length === 0;

  function move(way: Way) {
    if (notStarted) return;
    setGameResult(game(gameResult.grid, way));
  }

  function startGame(size: number) {
    setGameResult({ grid: start(size), status: "playing" });
  }

  function changeSize(size: number) {
    startGame(size);
    setShowSizes((prev) => !prev);
  }

  return (
    <>
      {notStarted && <StartScreen onStart={startGame} />}

      {!notStarted && (
        <>
          <PlayButtons onMove={move} />
          <button onClick={() => setShowSizes((prev) => !prev)}>
            Выбрать другое поле
          </button>
        </>
      )}

      {showSizes && <ChoiceButtons onStart={changeSize} />}

      <MainGrid grid={gameResult.grid} />
    </>
  );
}

export default App;
