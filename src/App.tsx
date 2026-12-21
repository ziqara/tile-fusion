import { useEffect, useRef, useState } from "react";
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
  const secondsOfGame = useRef(0);
  const { startGame, gameResult, notStarted, move, started } = useGame();
  const [record, setRecord] = useState<number>(0);

  useEffect(() => {
    if (gameResult.status === "playing" && started) {
      const id = setInterval(
        () => (secondsOfGame.current = secondsOfGame.current + 1),
        1000,
      );
      return () => clearInterval(id);
    }
  }, [gameResult.status, started]);

  useEffect(() => {
    if (gameResult.status === "win") {
      const best = JSON.parse(localStorage.getItem(`best`) ?? `{}`);
      const size = gameResult.grid.length;
      const time = secondsOfGame.current;
      if (best[size] === undefined || time < best[size]) {
        best[size] = time;
        localStorage.setItem("best", JSON.stringify(best));
      }
      setRecord(best[size]);
    }
  }, [gameResult.status]);

  function changeSize(size: number) {
    startGame(size);
    setShowSizes(false);
    secondsOfGame.current = 0;
  }

  function restart() {
    startGame(gameResult.grid.length);
    setShowSizes(false);
    secondsOfGame.current = 0;
  }

  if (notStarted) return <StartScreen onStart={startGame} />;

  const convertedSec = (value: number): string => {
    const sec = String(value % 60).padStart(2, "0");
    const min = String(Math.floor(value / 60)).padStart(2, "0");
    return `${min}:${sec}`;
  };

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
      {showSizes && <ChoiceButtons onStart={changeSize} />}

      <div className={styles.board}>
        <MainGrid grid={gameResult.grid} />

        {gameResult.status !== "playing" && (
          <div className={styles.result}>
            <p>Время: {convertedSec(secondsOfGame.current)}</p>
            {gameResult.status === "win" && (
              <p>Рекорд: {convertedSec(record)}</p>
            )}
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
