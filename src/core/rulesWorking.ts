import { columnOrRow, findEmpty } from "./gridWorking.ts";
import type { Grid, Row } from "./types.ts";

export function win(grid: Grid): boolean {
  return grid.some((row) => row.includes(2048));
}

function checkMerge(row: Row): boolean {
  const deletedNulls = row.filter((e) => e !== 0);
  for (let i = 0; i < deletedNulls.length - 1; i++) {
    if (deletedNulls[i] === deletedNulls[i + 1]) return true;
  }
  return false;
}

export function loss(grid: Grid): boolean {
  const size: number[] = Array.from({ length: grid.length }, (_, i) => i);
  if (findEmpty(grid).length === 0) {
    const columnns = size.map((i) => columnOrRow(grid, i));
    return (
      !columnns.some((row) => checkMerge(row)) &&
      !grid.some((row) => checkMerge(row))
    );
  }
  return false;
}
