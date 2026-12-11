import { changeLeftOrTop, changeRightOrBottom } from "./rowWorking.ts";
import type { Grid, Row, Way } from "./types.ts";

export function columnOrRow(matrix: Grid, i: number): Row {
  const result = matrix.map((e) => e[i]);
  return result;
}

function find(row: Row): number[] {
  return row.map((e, i) => (e === 0 ? i : -1)).filter((e) => e !== -1);
}

export function findEmpty(grid: Grid): number[][] {
  return grid.flatMap((row, rowIndex) =>
    find(row).map((col) => [rowIndex, col]),
  );
}

export function toWay(grid: Grid, way: Way): Grid {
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
    const size: number[] = Array.from({ length: grid.length }, (_, i) => i);
    const columns = size.map((e) => columnOrRow(grid, e));
    for (let i = 0; i < grid.length; i++) {
      let row = columns[i];
      way === "top" && resultForHeight.push(changeLeftOrTop(row));
      way === "bottom" && resultForHeight.push(changeRightOrBottom(row));
    }
    return size.map((e) => columnOrRow(resultForHeight, e));
  }

  return grid;
}
