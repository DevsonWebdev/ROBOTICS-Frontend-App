function RoundedImg({
  src,
  alt,
  styles,
}: {
  src: string;
  alt: string;
  styles: string;
}) {
  return (
    <div className="rounded-md overflow-hidden">
      <img src={src} alt={alt} loading="lazy" className={`object-cover ${styles} `} />
    </div>
  );
}

export default RoundedImg;
