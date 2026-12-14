import { useState } from "react";
import { type GameStatus } from "./core/types";
import { PlayButtons } from "./components/PlayButtons.tsx";
import { ChoiceButtons } from "./components/ChoiceButtons.tsx";
import { MainGrid } from "./components/MainGrid.tsx";
import { StartScreen } from "./components/StartScreen.tsx";
import { useGame } from "./hooks/useGame.ts";

const RESULT_TEXT: Record<GameStatus, string> = {
  playing: "",
  win: "Победа",
  loss: "Поражение",
};

function App() {
  const [showSizes, setShowSizes] = useState<boolean>(false);

  const { startGame, gameResult, notStarted, move } = useGame();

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
