export type Row = number[];

export type Grid = number[][];

export const WAYS = ["left", "right", "top", "bottom"] as const;
export type Way = (typeof WAYS)[number];

export function isWay(value: unknown): value is Way {
  return (
    typeof value === "string" && (WAYS as readonly string[]).includes(value)
  );
}

export type Address = [number, number];

export type GameStatus = "playing" | "win" | "loss";

export type GameResult = {
  grid: Grid;
  status: GameStatus;
};
