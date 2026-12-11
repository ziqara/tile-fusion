import { test } from "node:test";
import assert from "node:assert/strict";
import { loss, win } from "../src/core/rulesWorking.ts";

const stuck = [
  [2, 4, 2, 4],
  [4, 2, 4, 2],
  [2, 4, 2, 4],
  [4, 2, 4, 2],
];

test("win: есть 2048", () => {
  assert.equal(win([[0, 0, 0, 0], [0, 2048, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]), true);
});

test("win: 2048 нет", () => {
  assert.equal(win(stuck), false);
});

test("loss: поле полное и слияний нет", () => {
  assert.equal(loss(stuck), true);
});

test("loss: есть пустая клетка", () => {
  const grid = [[2, 4, 2, 4], [4, 2, 4, 2], [2, 4, 2, 4], [4, 2, 4, 0]];
  assert.equal(loss(grid), false);
});

test("loss: поле полное, но можно слить по ряду", () => {
  const grid = [[2, 4, 2, 2], [4, 2, 4, 8], [2, 4, 2, 2], [4, 2, 4, 4]];
  assert.equal(loss(grid), false);
});

test("loss: поле полное, но можно слить по колонке", () => {
  const grid = [[2, 4, 2, 4], [4, 2, 4, 2], [2, 4, 2, 4], [2, 8, 2, 4]];
  assert.equal(loss(grid), false);
});
