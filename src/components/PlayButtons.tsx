import type { Way } from "../core/types";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  type LucideIcon,
} from "lucide-react";
import styles from "./PlayButtons.module.css";
interface PlayButtonsProps {
  onMove: (way: Way) => void;
}

const WAYS: Way[] = ["top", "left", "right", "bottom"];

const ICONS: Record<Way, LucideIcon> = {
  left: ArrowLeft,
  right: ArrowRight,
  top: ArrowUp,
  bottom: ArrowDown,
};

export function PlayButtons({ onMove }: PlayButtonsProps) {
  return (
    <div className={styles.playButtons}>
      {WAYS.map((way) => {
        const Icon = ICONS[way];
        return (
          <button className={styles[way]} key={way} onClick={() => onMove(way)}>
            <Icon />
          </button>
        );
      })}
    </div>
  );
}
