import { ChoiceButtons } from "./ChoiceButtons";
import styles from "./StartScreen.module.css";

interface StartScreenProps {
  onStart: (size: number) => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className={styles.startScreen}>
      <p className={styles.greeting}>Выбери размер поля и начни играть</p>
      <ChoiceButtons onStart={onStart} />
    </div>
  );
}
