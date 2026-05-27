import MdText from "./mdText";
import RoundedImg from "./roundedImg";
import Flex from "../layout/flex";
import SmText from "./smText";
import SmHeading from "./smHeading";
function TestimonialCard({
  imgSrc,
  text,
  userName,
  useCaseTitle,
}: {
  imgSrc: string;
  text: string;
  userName: string;
  useCaseTitle: string;
}) {
  return (
    <div
      className={`bg-secondary shadow-md shadow-accent p-3 w-full  text-center lg:px-4 rounded-lg m-3 `}
    >
      <Flex
        justStyle="justify-center"
        itemsStyle="items-center "
        others="lg:flex-col "
      >
        <SmText text={text} styles="text-white font-semibold py-1" />
        <SmHeading text={userName} styles="p-0 m-0 text-primary " />
        <MdText
          text={useCaseTitle}
          styles="text-xsm mb-2 text-gray-300 p-0 m-0 "
        />
        <RoundedImg
          src={imgSrc}
          alt={`Image for ${userName}`}
          styles="size-20 rounded-xl object-top  "
        />
      </Flex>
    </div>
  );
}

export default TestimonialCard;
