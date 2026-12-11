import { test } from "node:test";
import assert from "node:assert/strict";
import { game } from "../src/core/gameWorking.ts";

const zeros = [0, 0, 0, 0];

function sum(grid: number[][]): number {
  return grid.flat().reduce((a, b) => a + b, 0);
}

test("пустой ход: то же поле и playing", () => {
  const grid = [[2, 0, 0, 0], zeros, zeros, zeros];
  const result = game(grid, "left");
  assert.equal(result.grid, grid);
  assert.equal(result.status, "playing");
});

test("после настоящего хода появляется ровно одна плитка 2 или 4", () => {
  const grid = [[0, 2, 0, 0], zeros, zeros, zeros];
  const result = game(grid, "left");
  const added = sum(result.grid) - sum(grid);
  assert.equal(result.status, "playing");
  assert.equal(result.grid[0][0], 2);
  assert.ok(added === 2 || added === 4);
  assert.equal(result.grid.flat().filter((x) => x !== 0).length, 2);
});

test("победа: две 1024 сливаются в 2048", () => {
  const grid = [[1024, 1024, 0, 0], zeros, zeros, zeros];
  const result = game(grid, "left");
  assert.equal(result.status, "win");
  assert.equal(result.grid[0][0], 2048);
});

test("поражение: последний ход заполняет поле без слияний", () => {
  const grid = [
    [2, 4, 2, 4],
    [4, 2, 4, 2],
    [32, 4, 8, 4],
    [8, 2, 16, 0],
  ];
  const result = game(grid, "right");
  assert.equal(result.status, "loss");
});

test("game не меняет исходное поле", () => {
  const grid = [[2, 2, 0, 0], zeros, zeros, zeros];
  const copy = grid.map((row) => [...row]);
  game(grid, "left");
  assert.deepEqual(grid, copy);
});
