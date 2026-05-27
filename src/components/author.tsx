import SmHeading from "./smHeading";
import CircleImg from "./circleImg";
import Flex from "../layout/flex";
type Author = { name: string; avatar: string; role: string };
function PostAuthor({ author }: { author: Author }) {
  const { name, avatar, role } = author;
  return (
    <Flex
      justStyle="jusstify-start"
      itemsStyle="items-center"
      others="max-lg:flex-row"
    >
      <CircleImg
        alt={`Image for author ${name}`}
        src={avatar}
        styles="w-[3rem] h-[3rem]"
      />
      <div className="w-full">
        <SmHeading styles="leading-0  pb-0" text={name} />
        <h6 className="font-semibold text-gray-500 text-sm  -mt-4">{role}</h6>
      </div>
    </Flex>
  );
}

export default PostAuthor;
