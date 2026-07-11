// import Letter from "./components/Letter";
import type { ChangeEvent } from "react";
import InputsContainer from "./components/InputsContainer";
import WordInput from "./components/WordInput";

function App() {
  function handleInputChaining(
    e: ChangeEvent<HTMLInputElement>,
    index: number,
  ) {
    if (e.target.value.length !== 1) return;

    const letterInputs = Array.from(
      document.querySelectorAll<HTMLInputElement>('input[type="text"]'),
    );
    const nextInput = letterInputs[index + 1];

    nextInput?.focus();
  }

  const wordInputs = Array.from({ length: 6 }, (_, rowIndex: number) => (
    <WordInput
      key={rowIndex}
      rowIndex={rowIndex}
      func={
        ((e: ChangeEvent<HTMLInputElement>, inputIndex: number) =>
          handleInputChaining(e, inputIndex)) as (
          e: ChangeEvent<HTMLInputElement>,
          index: number,
        ) => void
      }
    />
  ));

  return (
    <>
      <InputsContainer>{wordInputs}</InputsContainer>
    </>
  );
}

export default App;
