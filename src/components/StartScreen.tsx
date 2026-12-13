import { ChoiceButtons } from "./ChoiceButtons";

interface StartScreenProps {
  onStart: (size: number) => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div>
      <span>Выбери размер поля и начни играть</span>
      <ChoiceButtons onStart={onStart} />
    </div>
  );
}
