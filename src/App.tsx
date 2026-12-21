import { useEffect, useState } from "react";
import { type GameStatus } from "./core/types";
import { PlayButtons } from "./components/PlayButtons.tsx";
import { ChoiceButtons } from "./components/ChoiceButtons.tsx";
import { MainGrid } from "./components/MainGrid.tsx";
import { StartScreen } from "./components/StartScreen.tsx";
import { useGame } from "./hooks/useGame.ts";
import styles from "./App.module.css";

const RESULT_TEXT: Record<GameStatus, string> = {
  playing: "",
  win: "Победа",
  loss: "Поражение",
};

function App() {
  const [showSizes, setShowSizes] = useState<boolean>(false);

  const [seconds, setSeconds] = useState<number>(0);

  const { startGame, gameResult, notStarted, move, started } = useGame();

  useEffect(() => {
    if (gameResult.status === "playing" && started) {
      const id = setInterval(() => setSeconds((prev) => prev + 1), 1000);
      return () => clearInterval(id);
    }
  }, [gameResult.status, started]);

  function changeSize(size: number) {
    startGame(size);
    setShowSizes(false);
    setSeconds(0);
  }

  function restart() {
    startGame(gameResult.grid.length);
    setShowSizes(false);
    setSeconds(0);
  }

  if (notStarted) return <StartScreen onStart={startGame} />;

  return (
    <div className={styles.game}>
      <div className={styles.toolbar}>
        <button onClick={restart}>Заново</button>
        <button
          className={showSizes ? styles.active : ""}
          onClick={() => setShowSizes((prev) => !prev)}
        >
          Размер поля
        </button>
      </div>
      <span>{seconds}</span>
      {showSizes && <ChoiceButtons onStart={changeSize} />}

      <div className={styles.board}>
        <MainGrid grid={gameResult.grid} />

        {gameResult.status !== "playing" && (
          <div className={styles.result}>
            <p>{RESULT_TEXT[gameResult.status]}</p>
            <button onClick={restart}>Ещё раз</button>
          </div>
        )}
      </div>

      <PlayButtons onMove={move} />
    </div>
  );
}

export default App;
