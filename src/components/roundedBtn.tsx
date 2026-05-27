import type React from "react";

type ButtonProps = {
  text: string;
  inputValue: string;
  icon: React.ReactNode;
  styles?: string;
  handleClick: (inputValue: string) => void;
};
const RoundedBtn = (props: ButtonProps) => {
  const { text, icon, styles = "", handleClick, inputValue } = props;
  return (
    <button
      onClick={() => handleClick(inputValue)}
      type="button"
      className={`bg-accent text-center hover:bg-accent/95 text-white font-bold py-2 px-4 rounded-md ${styles}`}
    >
      {icon && <span className="me-2"> {icon} </span>}
      <span> {text}</span>
    </button>
  );
};

export default RoundedBtn;
