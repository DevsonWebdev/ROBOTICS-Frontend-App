type CustomButtonProps = {
  children: React.ReactNode;
  text: string;
  styles: string;
  input: string | number;
  handleClick: (input: string | number) => void;
};

function CustBtn(props: CustomButtonProps) {
  const { children, text, handleClick, input, styles } = props;

  return (
    <button
      onClick={() => handleClick(input)}
      type="button"
      className={`flex justify-center items-center bg-accent text-white p-1 rounded-md hover:bg-dark hover:text-accent ${styles}`}
    >
      {children}
      <span className="font-semibold font-tech relative before:absolute before:-left-4 before:w-4">
        {text}
      </span>
    </button>
  );
}
export default CustBtn;
