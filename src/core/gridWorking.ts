import { changeLeftOrTop, changeRightOrBottom } from "./rowWorking.ts";
import type { Address, Grid, Row, Way } from "./types.ts";

export function columnOrRow(matrix: Grid, i: number): Row {
  const result = matrix.map((row) => row[i]);
  return result;
}

export function toColumns(grid: Grid): Grid {
  const indexes: number[] = Array.from({ length: grid.length }, (_, i) => i);
  return indexes.map((index) => columnOrRow(grid, index));
}

function findZeroIndexes(row: Row): number[] {
  return row
    .map((value, index) => (value === 0 ? index : -1))
    .filter((index) => index !== -1);
}

export function findEmpty(grid: Grid): Address[] {
  return grid.flatMap((row, rowIndex): Address[] =>
    findZeroIndexes(row).map((col): Address => [rowIndex, col]),
  );
}

export function shiftGrid(grid: Grid, way: Way): Grid {
  let resultForSide = [];
  let resultForHeight = [];

  if (way === "left" || way === "right") {
    for (let i = 0; i < grid.length; i++) {
      let row = grid[i];
      way === "left" && resultForSide.push(changeLeftOrTop(row));
      way === "right" && resultForSide.push(changeRightOrBottom(row));
    }
    return resultForSide;
  }

  if (way === "top" || way === "bottom") {
    const columns = toColumns(grid);
    for (let i = 0; i < grid.length; i++) {
      let row = columns[i];
      way === "top" && resultForHeight.push(changeLeftOrTop(row));
      way === "bottom" && resultForHeight.push(changeRightOrBottom(row));
    }
    return toColumns(resultForHeight);
  }

  return grid;
}
