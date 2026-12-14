import { useEffect, useState, type SetStateAction } from "react";
import {
  isWay,
  type GameResult,
  type GameStatus,
  type Way,
} from "./core/types";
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

  const [key, setKey] = useState<string>("");

  const notStarted =
    gameResult.grid.length === 0 || gameResult.grid[0].length === 0;

  const RESULT_TEXT: Record<GameStatus, string> = {
    playing: "",
    win: "Победа",
    loss: "Поражение",
  };

  const KEY_TEXT: Record<string, Way> = {
    ArrowUp: "top",
    ArrowDown: "bottom",
    ArrowRight: "right",
    ArrowLeft: "left",

    w: "top",
    s: "bottom",
    d: "right",
    a: "left",
  };

  const onKey = (event: { key: SetStateAction<string> }) => setKey(event.key);

  useEffect(() => {
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const way = KEY_TEXT[key];
    if (isWay(way)) move(way);
    setKey("");
  }, [key]);

  function move(way: Way) {
    if (notStarted) return;
    if (gameResult.status !== "playing") return;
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
      <p>{RESULT_TEXT[gameResult.status]}</p>

      {notStarted && <StartScreen onStart={startGame} />}
      <MainGrid grid={gameResult.grid} />
      {!notStarted && (
        <>
          <PlayButtons onMove={move} />
          <button onClick={() => setShowSizes((prev) => !prev)}>
            Выбрать другое поле
          </button>
          <button
            onClick={() => {
              startGame(gameResult.grid.length);
            }}
          >
            Заново
          </button>
        </>
      )}

      {showSizes && <ChoiceButtons onStart={changeSize} />}
    </>
  );
}

export default App;
