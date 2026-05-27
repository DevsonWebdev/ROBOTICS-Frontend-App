function MdHeading({ text, styles }: { text: string; styles: string }) {
  return <h2 className={`text-3xl font-bold font-orbt mb-4 ${styles}`}>{text}</h2>;
}

export default MdHeading;
