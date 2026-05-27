function Flex({
  children,
  justStyle,
  itemsStyle,
  others,
}: {
  children: React.ReactNode;
  justStyle: string;
  itemsStyle: string;
  others: string;
}) {
  return (
    <div
      className={`flex flex-col lg:flex-row ${justStyle} ${itemsStyle} ${others}`}
    >
      {children}
    </div>
  );
}

export default Flex;
