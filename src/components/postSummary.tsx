import Flex from "../layout/flex";
import RoundedImg from "./roundedImg";
import { Link } from "react-router-dom";
import SmHeading from "./smHeading";
import SmText from "./smText";
import GridCols from "../components/gridColumns";
function PostSummary({
  title,
  imgSrc,
  content,
  id,
}: {
  imgSrc: string;
  content: string;
  id: string;
  title: string;
}) {
  return (
    <GridCols styles="mb-2 col-span-6 sm:col-start-2  sm:col-span-4 ">
      <Flex
        justStyle="justify-start"
        itemsStyle="items-center"
        others="p-3 md:flex-row rounded-2xl bg-secondary/10 m-1"
      >
        <RoundedImg
          alt={title}
          styles="size-[25rem] object-top "
          src={imgSrc}
        />
        <div className="w-full p-3">
          <SmHeading text={title} styles="text-accent/80" />
          <SmText text={content.slice(0, 100) + "..."} styles="" />
          <Link
            className=" ms-auto me-auto text-primary font-orbt font-semibold py-2 px-6  rounded-lg bg-accent/80 my-1"
            to={`/blog/${id}`}
          >
            Read more
          </Link>
        </div>
      </Flex>
    </GridCols>
  );
}

export default PostSummary;
