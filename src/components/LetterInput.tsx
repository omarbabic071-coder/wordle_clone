import type { ChangeEvent } from "react";

interface LetterInputProps {
  func: (e: ChangeEvent<HTMLInputElement>, index: number) => void;
  index: number;
}

function LetterInput({ func, index }: LetterInputProps) {
  return (
    <input
      type="text"
      className="h-20 w-20 rounded-2xl p-3 bg-white text-center text-5xl my-3"
      maxLength={1}
      onChange={(e) => func(e, index)}
    />
  );
}

export default LetterInput;
