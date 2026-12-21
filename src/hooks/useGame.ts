import { useEffect, useReducer } from "react";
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

type GameState = GameResult & { started: boolean };

type GameAction = { type: "start"; size: number } | { type: "move"; way: Way };

function reducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "start":
      return { grid: start(action.size), status: "playing", started: false };

    case "move":
      if (state.grid.length === 0 || state.grid[0].length === 0) return state;
      if (state.status !== "playing") return state;
      return { ...game(state.grid, action.way), started: true };
  }
}

export function useGame() {
  const [state, dispatch] = useReducer(reducer, {
    grid: [[]],
    status: "playing",
    started: false,
  });

  const notStarted = state.grid.length === 0 || state.grid[0].length === 0;

  function move(way: Way) {
    dispatch({ type: "move", way });
  }

  function startGame(size: number) {
    dispatch({ type: "start", size });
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

  return {
    startGame,
    gameResult: state,
    notStarted,
    move,
    started: state.started,
  };
}
