import type { Way } from "../core/types";

interface PlayButtonsProps {
  onMove: (way: Way) => void;
}

const WAYS: Way[] = ["right", "left", "top", "bottom"];

const LABELS: Record<Way, string> = {
  left: "Влево",
  right: "Вправо",
  top: "Вверх",
  bottom: "Вниз",
};

export function PlayButtons({ onMove }: PlayButtonsProps) {
  return WAYS.map((way) => (
    <button key={way} onClick={() => onMove(way)}>
      {LABELS[way]}
    </button>
  ));
}
