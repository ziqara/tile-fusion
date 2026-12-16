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
                // ключ меняется вместе с числом: React создаёт клетку заново,
                // и CSS-анимация появления срабатывает только на изменившихся плитках
                key={`${j}-${cell}`}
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
