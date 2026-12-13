import { useState } from "react";

interface StartScreenProps {
  onStart: (size: number) => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  const [startValue, setStartValue] = useState<string>("");

  return (
    <>
      <input
        placeholder="Введите размер поля"
        value={startValue}
        onChange={(e) => setStartValue(e.target.value)}
      />

      <button onClick={() => onStart(Number(startValue))}>Начать игру</button>
    </>
  );
}
