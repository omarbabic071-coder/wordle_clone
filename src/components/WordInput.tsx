import type { ChangeEvent } from "react";
import LetterInput from "./LetterInput";

interface WordInputProps {
  func: (e: ChangeEvent<HTMLInputElement>, index: number) => void;
  rowIndex: number;
}

function WordInput({ func, rowIndex }: WordInputProps) {
  const wordInput = Array.from({ length: 5 }, (_, i) => (
    <LetterInput key={i} index={rowIndex * 5 + i} func={func} />
  ));

  return (
    <form className="flex justify-center items-center w-120 gap-5 ">
      {wordInput}
    </form>
  );
}

export default WordInput;
