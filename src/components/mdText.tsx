function MdText({ text, styles }: { text: string; styles: string }) {
  return <p className={`text-xl font-semibold font-tech mb-1 ${styles}`}>{text}</p>;
}

export default MdText;
