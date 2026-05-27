function SmText({ text, styles }: { text: string; styles: string }) {
  return (
    <p className={`text-lg font-semibold font-tech mb-1 ${styles}`}>{text}</p>
  );
}

export default SmText;
