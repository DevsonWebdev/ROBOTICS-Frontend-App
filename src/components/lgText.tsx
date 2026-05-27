function LgText({ text, styles }: { text: string; styles: string }) {
  return (
    <p
      className={`text-xl md:text-2xl lg:text-3xl text-secondary font-semibold font-tech mb-1 ${styles} `}
    >
      {text}
    </p>
  );
}

export default LgText;
