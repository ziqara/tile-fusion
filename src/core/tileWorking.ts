import { findEmpty } from "./gridWorking.ts";
import type { Address, Grid } from "./types.ts";

const PROBABILITY_OF_TWO = 0.65;

export function randomAddress(addresses: Address[]): Address | null {
  if (addresses.length === 0) return null;
  const index = Math.floor(Math.random() * addresses.length);
  return addresses[index];
}

export function randomFourOrTwo(): number {
  return Math.random() < PROBABILITY_OF_TWO ? 2 : 4;
}

export function setCell(grid: Grid, address: Address, value: number): Grid {
  const copyGrid = grid.map((row) => [...row]);
  const [row, col] = address;
  copyGrid[row][col] = value;
  return copyGrid;
}

export function addRandomTile(grid: Grid): Grid {
  const emptyCells = findEmpty(grid);
  const targetCell = randomAddress(emptyCells);
  if (targetCell === null) return grid;
  const gridWithTile = setCell(grid, targetCell, randomFourOrTwo());
  return gridWithTile;
}
