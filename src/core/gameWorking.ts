import { move } from "./moveWorking.ts";
import { loss, win } from "./rulesWorking.ts";
import { addRandomTile } from "./tileWorking.ts";
import type { GameResult, Grid, Way } from "./types.ts";

export function game(grid: Grid, way: Way): GameResult {
  const movedGrid = move(grid, way);
  if (movedGrid === grid) return { grid, status: "playing" };
  if (win(movedGrid)) return { grid: movedGrid, status: "win" };
  const nextGrid = addRandomTile(movedGrid);
  if (loss(nextGrid)) return { grid: nextGrid, status: "loss" };
  return { grid: nextGrid, status: "playing" };
}
