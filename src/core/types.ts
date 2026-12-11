export type Row = number[];

export type Grid = number[][];

export type Way = "left" | "right" | "top" | "bottom";

export type Address = [number, number];

export type GameStatus = "playing" | "win" | "loss";

export type GameResult = {
  grid: Grid;
  status: GameStatus;
};
