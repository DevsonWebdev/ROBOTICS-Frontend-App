function CircleImg({
  src,
  alt,
  styles,
}: {
  src: string;
  alt: string;
  styles: string;
}) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={`rounded-full m-1 w-20 h-20 border border-accent hover:scale-105 transition-transform duration-300 ${styles}`}
    />
  );
}

export default CircleImg;
