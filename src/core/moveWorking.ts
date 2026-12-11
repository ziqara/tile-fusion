import { shiftGrid } from "./gridWorking.ts";
import type { Grid, Row, Way } from "./types.ts";

function sameRow(a: Row, b: Row): boolean {
  return a.length === b.length && a.every((value, index) => value === b[index]);
}

function sameGrid(a: Grid, b: Grid): boolean {
  return (
    a.length === b.length && a.every((row, index) => sameRow(row, b[index]))
  );
}

export function move(grid: Grid, way: Way): Grid {
  const newGrid = shiftGrid(grid, way);
  return sameGrid(grid, newGrid) ? grid : newGrid;
}
