function SmHeading({ text, styles }: { text: string; styles: string }) {
  return (
    <h1
      className={`text-md md:text-lg lg:text-xl font-bold font-orbt mb-4 ${styles}`}
    >
      {text}
    </h1>
  );
}

export default SmHeading;
