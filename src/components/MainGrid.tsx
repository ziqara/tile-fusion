import type { Grid } from "../core/types";
import styles from "./MainGrid.module.css";

interface MainGridProps {
  grid: Grid;
}

export function MainGrid({ grid }: MainGridProps) {
  return (
    <>
      <ul className={styles.grid}>
        {grid.map((row, i) => (
          <li className={styles.rows} key={i}>
            {row.map((cell, j) => (
              <span
                key={j}
                className={`${styles.cells} ${styles[`tile-${cell}`]}`}
              >
                {cell === 0 ? "" : cell}
              </span>
            ))}
          </li>
        ))}
      </ul>
    </>
  );
}
