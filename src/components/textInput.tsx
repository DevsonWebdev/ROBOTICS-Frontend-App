function TextInput({
  errorMessage,
  kind,
  label,
  holderText,
  styles,
}: {
  errorMessage: string | boolean;
  kind: string;
  label: string;
  holderText: string;
  styles: string;
}) {
  return (
    <div className="mb-2 relative">
      <label htmlFor={kind}>{label}</label>
      <textarea
        id={kind}
        name={kind}
        placeholder={holderText}
        className={`w-full text-primary bg-secondary px-2 py-3 min-h-32 forcus:outline-accent  rounded-xl   focus:outline-accent  ${styles} ${errorMessage ? "border-2 border-red-600" : "border-2 border-green-600"} ${styles}`}
      ></textarea>
      {errorMessage && <p className="text-red-600">{errorMessage}</p>}
    </div>
  );
}

export default TextInput;
