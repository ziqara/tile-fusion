import { findEmpty } from "./gridWorking.ts";
import { move } from "./moveWorking.ts";
import { loss, win } from "./rulesWorking.ts";
import { setCell, randomAddress, randomFourOrTwo } from "./tileWorking.ts";
import type { GameResult, Grid, Way } from "./types.ts";

export function game(grid: Grid, way: Way): GameResult {
  const movedGrid = move(grid, way);
  if (movedGrid === grid) return { grid, status: "playing" };
  if (win(movedGrid)) return { grid: movedGrid, status: "win" };
  const emptyAddresses = findEmpty(movedGrid);
  const address = randomAddress(emptyAddresses);
  if (address === null) return { grid: movedGrid, status: "playing" };
  const nextGrid = setCell(movedGrid, address, randomFourOrTwo());
  if (loss(nextGrid)) return { grid: nextGrid, status: "loss" };
  else {
    return { grid: nextGrid, status: "playing" };
  }
}
