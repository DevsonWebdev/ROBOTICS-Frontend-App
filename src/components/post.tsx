import { BiShare } from "react-icons/bi";
import { useEffect } from "react";
import { toast } from "react-toastify";
import { useParams, Link } from "react-router-dom";
import SmHeading from "../components/smHeading";
import SmText from "../components/smText";
import MdText from "../components/mdText";
import TextCard from "../components/textCard";
import Author from "./author";
import RoundedImg from "./roundedImg";
import Section from "./section";
type Post = {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  featuredImage: string;
  publishedAt: string;
  readTime: string;
  tags: string[];
  author: {
    name: string;
    avatar: string;
    role: string;
  };
};
import blogData from "../assets/devData/blogPosts.json";
function Post() {
  const { blogPostId } = useParams();
  const post: Post = blogData.find((blog) => blog.id === blogPostId) || {};

  const {
    title,
    excerpt,
    category,
    content,
    tags,
    readTime,
    publishedAt,
    author,
    featuredImage,
  } = post;

  const share = async () => {
    const url = window.location.href;
    if (!navigator.share)
      return toast.error("Web sharing is not supported on this device.");
    try {
      navigator.share({
        title: post.title,
        text: post.content,
        url: url,
      });
    } catch (error) {
      toast.warning(
        "Something went wrong, check clipboard to share via url instaed",
      );
      navigator.clipboard.writeText(url);
      console.error(error);
    }
  };
  useEffect(() => window.scroll(0, 0), []);
  return (
    <Section styles="blog-post text-secondary px-3 md:mx-10 lg:mx-[15rem]">
      <TextCard
        styles="shadow-none bg-secondary/5 rounded-2xl p-3"
        flexStyles=""
      >
        <p className="py-1 ms-auto ">
          <span className="text-primary rounded-2xl px-3 py-1 leading-2 bg-accent">
            {category}
          </span>
        </p>
        <Author author={author} />
        <SmHeading text={title} styles="pb-3 text-accent/90" />
        <RoundedImg
          alt={`Image showing ${title}`}
          src={featuredImage}
          styles=" size-[30rem] md:size-[35rem] lg:size-[40rem] "
        />
        <MdText text={excerpt} styles="font-mono" />
        <SmText text={content} styles="indent-8" />
        <p className="py-1 ms-auto font-semibold">
          <span className="text-primary rounded-sm px-3 py-1 leading-2 bg-secondary/80">
            {readTime}
          </span>
        </p>
        <SmText text={`Published on ${publishedAt}`} styles="" />
        <SmText text={`Trend ${tags?.map((tag) => "#" + tag)}`} styles="" />
        <BiShare
          onClick={() => share()}
          role="button"
          size={40}
          className="ms-auto cursor-pointer text-secondary p-1 rounded-full bg-accent/10 hover:text-accent hover:bg-secondary/20  "
        />
      </TextCard>
      <Link
        className=" ms-auto me-auto  block text-center text-primary font-orbt font-semibold py-1 px-6  rounded-md bg-accent/80 my-1"
        to={`/blog`}
      >
        Return to blog page
      </Link>
    </Section>
  );
}

export default Post;
