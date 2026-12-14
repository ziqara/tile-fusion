import { useEffect, useState, type SetStateAction } from "react";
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

  const [key, setKey] = useState<string>("");

  const notStarted =
    gameResult.grid.length === 0 || gameResult.grid[0].length === 0;

  function move(way: Way) {
    if (notStarted) return;
    if (gameResult.status !== "playing") return;
    setGameResult(game(gameResult.grid, way));
  }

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

  function startGame(size: number) {
    setGameResult({ grid: start(size), status: "playing" });
  }

  return { startGame, gameResult, notStarted, move };
}
