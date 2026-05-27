function LgHeading({ text, styles }: { text: string; styles: string }) {
  return (
    <h1
      className={`text-3xl md:text-4xl lg:text-5xl font-orbt text-secondary font-bold mb-4 ${styles}`}
    >
      {text}
    </h1>
  );
}

export default LgHeading;
