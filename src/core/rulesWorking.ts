import { findEmpty, toColumns } from "./gridWorking.ts";
import type { Grid, Row } from "./types.ts";

const WIN_TILE = 2048;

export function win(grid: Grid): boolean {
  return grid.some((row) => row.includes(WIN_TILE));
}

function checkMerge(row: Row): boolean {
  const withoutZeros = row.filter((value) => value !== 0);
  for (let i = 0; i < withoutZeros.length - 1; i++) {
    if (withoutZeros[i] === withoutZeros[i + 1]) return true;
  }
  return false;
}

export function loss(grid: Grid): boolean {
  if (findEmpty(grid).length > 0) return false;
  const columns = toColumns(grid);
  return (
    !columns.some((row) => checkMerge(row)) &&
    !grid.some((row) => checkMerge(row))
  );
}
