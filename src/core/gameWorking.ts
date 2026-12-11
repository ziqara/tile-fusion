import { findEmpty } from "./gridWorking.ts";
import { move } from "./moveWorking.ts";
import { loss, win } from "./rulesWorking.ts";
import { numberToEmptyCell, random, randomFourOrTwo } from "./tileWorking.ts";

export function game(
  grid: number[][],
  way: string,
): { grid: number[][]; status: "playing" | "win" | "loss" } {
  const moveGrid = move(grid, way);
  if (moveGrid === grid) return { grid, status: "playing" };
  if (win(moveGrid)) return { grid: moveGrid, status: "win" };
  const emptyCellsAdress = findEmpty(moveGrid);
  const randomEmptyCellAddress = random(emptyCellsAdress);
  if (randomEmptyCellAddress === null)
    return { grid: moveGrid, status: "playing" };
  const nextGrid = numberToEmptyCell(
    moveGrid,
    randomEmptyCellAddress,
    randomFourOrTwo(),
  );
  if (loss(nextGrid)) return { grid: nextGrid, status: "loss" };
  else {
    return { grid: nextGrid, status: "playing" };
  }
}
