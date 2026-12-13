import type { Grid } from "../core/types";

interface MainGridProps {
  grid: Grid;
}

export function MainGrid({ grid }: MainGridProps) {
  return (
    <>
      <ul className="grid">
        {grid.map((row, i) => (
          <li className="rows" key={i}>
            {row.map((cell, j) => (
              <span key={j} className="cells">
                {cell}
              </span>
            ))}
          </li>
        ))}
      </ul>
    </>
  );
}
