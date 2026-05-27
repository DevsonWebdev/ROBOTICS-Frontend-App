import Flex from "../layout/flex";
function Input({
  errorMessage,
  inputType,
  kind,
  label,
  holderText,
  icon,
  styles,
  labelStyles,
}: {
  errorMessage: string | boolean;
  inputType: string;
  kind: string;
  label: string;
  labelStyles: string;
  holderText: string;
  icon: React.ReactNode;
  styles: string;
}) {
  return (
    <div className="mb-2 relative w-full">
      <label htmlFor={kind} className={`${labelStyles}`}>
        {label}
      </label>
      <input
        type={inputType}
        id={kind}
        name={kind}
        placeholder={holderText}
        className={` bg-secondary w-full h-10 text-primary py-1 px-3 rounded-3xl focus:outline-accent ${errorMessage ? " border-2 border-red-600" : "border-2 border-reen-600"} ${styles} `}
      />
      {errorMessage && <p className="text-red-600">{errorMessage}</p>}
      <Flex
        justStyle="just-fy-center"
        itemsStyle="items-center"
        others="absolute -left-7 bottom-4"
      >
        {icon}
      </Flex>
    </div>
  );
}

export default Input;
