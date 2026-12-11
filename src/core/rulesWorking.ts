import { columnOrRow, findEmpty } from "./gridWorking.ts";
import type { Grid, Row } from "./types.ts";

export function win(grid: Grid): boolean {
  return grid.some((row) => row.includes(2048));
}

function checkMerge(row: Row): boolean {
  const withoutZeros = row.filter((value) => value !== 0);
  for (let i = 0; i < withoutZeros.length - 1; i++) {
    if (withoutZeros[i] === withoutZeros[i + 1]) return true;
  }
  return false;
}

export function loss(grid: Grid): boolean {
  const indexes: number[] = Array.from({ length: grid.length }, (_, i) => i);
  if (findEmpty(grid).length === 0) {
    const columns = indexes.map((index) => columnOrRow(grid, index));
    return (
      !columns.some((row) => checkMerge(row)) &&
      !grid.some((row) => checkMerge(row))
    );
  }
  return false;
}
