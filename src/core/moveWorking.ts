import { toWay } from "./gridWorking.ts";
import type { Grid, Row, Way } from "./types.ts";

function sameRow(a: Row, b: Row): boolean {
  return a.length === b.length && a.every((e, index) => e === b[index]);
}

function sameGrid(a: Grid, b: Grid): boolean {
  return a.length === b.length && a.every((e, index) => sameRow(e, b[index]));
}

export function move(grid: Grid, way: Way): Grid {
  const newGrid = toWay(grid, way);
  return sameGrid(grid, newGrid) ? grid : newGrid;
}
