import type { Address, Grid } from "./types.ts";

export function randomAddress(addresses: Address[]): Address | null {
  if (addresses.length === 0) return null;
  const index = Math.floor(Math.random() * addresses.length);
  return addresses[index];
}

export function randomFourOrTwo(): number {
  const chance = Math.random();
  return chance < 0.65 ? 2 : 4;
}

export function setCell(grid: Grid, address: Address, value: number): Grid {
  const copyGrid = grid.map((row) => [...row]);
  copyGrid[address[0]][address[1]] = value;
  return copyGrid;
}
