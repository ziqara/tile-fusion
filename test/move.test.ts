import { test } from "node:test";
import assert from "node:assert/strict";
import { move } from "../src/core/moveWorking.ts";

const zeros = [0, 0, 0, 0];

test("влево: слияние, нули между числами, одно слияние на плитку", () => {
  const grid = [[2, 2, 4, 0], [2, 2, 2, 2], [2, 0, 2, 0], zeros];
  assert.deepEqual(move(grid, "left"), [
    [4, 4, 0, 0],
    [4, 4, 0, 0],
    [4, 0, 0, 0],
    zeros,
  ]);
});

test("вправо: то же в другую сторону", () => {
  const grid = [[2, 2, 4, 0], [2, 2, 2, 2], [2, 0, 2, 0], zeros];
  assert.deepEqual(move(grid, "right"), [
    [0, 0, 4, 4],
    [0, 0, 4, 4],
    [0, 0, 0, 4],
    zeros,
  ]);
});

test("вверх: колонка из четырёх 4 даёт две 8", () => {
  const grid = [
    [0, 0, 0, 4],
    [0, 0, 0, 4],
    [0, 0, 0, 4],
    [0, 0, 0, 4],
  ];
  assert.deepEqual(move(grid, "top"), [
    [0, 0, 0, 8],
    [0, 0, 0, 8],
    zeros,
    zeros,
  ]);
});

test("вниз: диагональ уезжает в нижний ряд", () => {
  const grid = [
    [2, 0, 0, 0],
    [0, 2, 0, 0],
    [0, 0, 2, 0],
    [0, 0, 0, 2],
  ];
  assert.deepEqual(move(grid, "bottom"), [zeros, zeros, zeros, [2, 2, 2, 2]]);
});

test("ход без сдвига возвращает то же самое поле", () => {
  const grid = [[2, 0, 0, 0], zeros, zeros, zeros];
  assert.equal(move(grid, "left"), grid);
});

test("move не меняет исходное поле", () => {
  const grid = [[2, 2, 0, 0], zeros, zeros, zeros];
  const copy = grid.map((row) => [...row]);
  move(grid, "left");
  assert.deepEqual(grid, copy);
});

test("влево: три одинаковых подряд, сливаются два левых", () => {
  const grid = [[2, 2, 2, 4], zeros, zeros, zeros];
  assert.deepEqual(move(grid, "left")[0], [4, 2, 4, 0]);
});

test("вправо: три одинаковых подряд, сливаются два правых", () => {
  const grid = [[4, 2, 2, 2], zeros, zeros, zeros];
  assert.deepEqual(move(grid, "right")[0], [0, 4, 2, 4]);
});
