function SubmitInput({
  inputType,
  kind,
  label,
  styles,
}: {
  inputType: string;
  kind: string;
  label: string;
  styles: string;
}) {
  return (
    <div className="mb-2 relative w-full">
      <input
        type={inputType}
        id={kind}
        name={kind}
        value={label}
        className={` bg-accent font-light cursor-pointer text-xl border-primary/80 w-full h-10 text-primary py-2 px-4 rounded-3xl ${styles}`}
      />
    </div>
  );
}

export default SubmitInput;
