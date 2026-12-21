import { useEffect, useState } from "react";
import { isWay, type GameResult, type Way } from "../core/types";
import { game, start } from "../core/game";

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

export function useGame() {
  const [gameResult, setGameResult] = useState<GameResult>({
    grid: [[]],
    status: "playing",
  });

  const [started, setStarted] = useState(false);

  const notStarted =
    gameResult.grid.length === 0 || gameResult.grid[0].length === 0;

  function move(way: Way) {
    setStarted(true);
    setGameResult((prev) => {
      if (prev.grid.length === 0 || prev.grid[0].length === 0) return prev;
      if (prev.status !== "playing") return prev;
      return game(prev.grid, way);
    });
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const way = KEY_TEXT[event.key];
      if (!isWay(way)) return;
      // Стрелки не прокручивают страницу, а кнопка, на которую кликали, теряет фокус
      event.preventDefault();
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
      move(way);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  function startGame(size: number) {
    setStarted(false);
    setGameResult({ grid: start(size), status: "playing" });
  }

  return { startGame, gameResult, notStarted, move, started };
}
