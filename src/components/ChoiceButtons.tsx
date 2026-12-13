interface ChoiceButtonsProps {
  onStart: (size: number) => void;
}

const CHOICE_OF_GRID = [4, 6, 8];

export function ChoiceButtons({ onStart }: ChoiceButtonsProps) {
  return (
    <div>
      {CHOICE_OF_GRID.map((choice) => (
        <button
          key={choice}
          onClick={() => {
            onStart(Number(choice));
          }}
        >
          {choice}
        </button>
      ))}
    </div>
  );
}
