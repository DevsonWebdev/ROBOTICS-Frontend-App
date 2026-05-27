import Flex from "../layout/flex";
function TextCard({
  children,
  styles,
  flexStyles,
}: {
  children: React.ReactNode;
  styles: string;
  flexStyles: string;
}) {
  return (
    <div
      className={`shadow shadow-accent rounded-md h-full w-full bg-primary/60 ${styles}`}
    >
      <Flex
        justStyle="justify-start"
        itemsStyle="items-start"
        others={`lg:flex-col h-full ${flexStyles} `}
      >
        {children}
      </Flex>
    </div>
  );
}

export default TextCard;
