interface InputsContainerProps {
  children: React.ReactNode;
}

//Makes the cards responsive when you resize the window with flexbox

function InputsContainer({ children }: InputsContainerProps) {
  return <div>{children}</div>;
}

export default InputsContainer;
