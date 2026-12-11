import type { Address, Grid } from "./types.ts";

export function random(cellsAddress: Address[]): Address | null {
  if (cellsAddress.length === 0) return null;
  const index = Math.floor(Math.random() * cellsAddress.length);
  return cellsAddress[index];
}

export function randomFourOrTwo(): number {
  const random = Math.random();
  return random < 0.65 ? 2 : 4;
}

export function numberToEmptyCell(
  grid: Grid,
  pairs: Address,
  value: number,
): Grid {
  const copyGrid = grid.map((e) => [...e]);
  copyGrid[pairs[0]][pairs[1]] = value;
  return copyGrid;
}
