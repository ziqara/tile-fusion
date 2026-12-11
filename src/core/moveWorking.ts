import { toWay } from "./gridWorking.ts";

function sameRow(a: number[], b: number[]): boolean {
  return a.length === b.length && a.every((e, index) => e === b[index]);
}

function sameGrid(a: number[][], b: number[][]): boolean {
  return a.length === b.length && a.every((e, index) => sameRow(e, b[index]));
}

export function move(grid: number[][], way: string): number[][] {
  const newGrid = toWay(grid, way);
  return sameGrid(grid, newGrid) ? grid : newGrid;
}
