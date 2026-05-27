function Grid({
  children,
  columnNumb,
}: {
  children: React.ReactNode;
  columnNumb: string;
}) {
  return (
    <div className={`w-full lg:px-10 grid grid-cols-1 ${columnNumb} lg:gap-4`}>
      {children}
    </div>
  );
}

export default Grid;
