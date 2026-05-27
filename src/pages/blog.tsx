import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Section from "../components/section";
import Grid from "../layout/grid";
import GridCols from "../components/gridColumns";
import blogData from "../assets/devData/blogPosts.json";
import PostSummary from "../components/postSummary";
import Form from "../components/Form";
import Input from "../components/input";
import SubmitInput from "../components/submitInput";
import RoundedBtn from "../components/roundedBtn";
import { fadeDown } from "../utils/motion/scrollReveal";
import { Link } from "react-router-dom";
import { BiLoader } from "react-icons/bi";
import { toast } from "react-toastify";
//

function Blog() {
  const [searchData, setSearchData] = useState<{ title: string; id: string }[]>(
    [],
  );
  const [searches, setSearches] = useState<{ title: string; id: string }[]>([]);
  //
  const removeCopies = (
    arrayWithObjectCopies: { title: string; id: string }[],
  ) => {
    const noCopies: { title: string; id: string }[] = [];
    arrayWithObjectCopies.forEach((copyOb) => {
      const existObj = noCopies.find((obj) => obj.id === copyOb.id);
      if (existObj) return;
      noCopies.push(copyOb);
    });
    return noCopies;
  };
  const matchSearchWords = (word: string) => {
    const searchTitleWord = word.toLocaleLowerCase();
    if (
      searchTitleWord === "of" ||
      searchTitleWord === "is" ||
      searchTitleWord === "in"
    )
      return;
    //
    const matches = blogData.filter((blog) => {
      const title = blog.title.toLocaleLowerCase();
      return title.includes(searchTitleWord);
    });
    //
    const searchInsights = matches.map((insight) => ({
      title: insight?.title,
      id: insight?.id,
    }));
    //
    setSearches([...searches, ...searchInsights]);
    setSearchData(removeCopies(searches));
  };
  //
  const handleSearch = (inputsData: {
    search: {
      data: string;
      message: string;
    };
  }): boolean => {
    //
    if (inputsData?.search?.data === "") {
      setSearchData([]);
      return false;
    }
    //
    const keyWords: string[] = inputsData.search.data.trim().split(" ");
    const lengthBg1: boolean = keyWords.length === 1;
    if (lengthBg1) {
      matchSearchWords(keyWords[0]);
    } else {
      keyWords.forEach((word) => matchSearchWords(word));
    }
    return false;
  };
  return (
    <Section styles="product-overview text-secondary">
      <Form
        handleSubmitData={handleSearch}
        inputDataNumber={1}
        styles="flex justify-start items-center"
      >
        <Input
          holderText="Start typing to get your next read"
          inputType="search"
          icon=""
          kind="search"
          label=""
          errorMessage={true}
          labelStyles=""
          styles="rounded-2xl  border-none focus:border-none focus:outline focus:outline-accent/80 inline  bg-accent/10 "
        />
        <SubmitInput
          inputType="submit"
          kind="searchSubmit"
          styles="inline ms-1 font-sm hover:bg-accent/90 w-auto"
          label="Search"
        />
      </Form>
      {searchData.length === 0 ? (
        <AnimatePresence mode="wait">
          <motion.div
            {...fadeDown(false)}
            className=" rounded-b-md bg-accent/10 p-2"
          >
            <p className="bg-accent/90 p-1 text-primary">
              Type... and search to see insights here.
            </p>
          </motion.div>
        </AnimatePresence>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            {...fadeDown(false)}
            className=" rounded-b-md bg-accent/10 p-2"
          >
            <p className="accent font-semibold">
              found {`(${searchData.length})`} matches
            </p>
            {searchData?.map((insight) => (
              <Link
                key={`search-${insight.id}`}
                className="w-full block text-accent hover:bg-accent/20 mb-1"
                to={`/blog/${insight?.id}`}
              >
                {insight?.title}{" "}
              </Link>
            ))}
          </motion.div>
        </AnimatePresence>
      )}
      <Grid columnNumb="sm:grid-cols-6 ">
        {blogData.map(({ id, content, title, featuredImage }) => (
          <PostSummary
            key={id}
            id={id}
            content={content}
            title={title}
            imgSrc={featuredImage}
          />
        ))}
        <GridCols styles="col-span-6">
          <div className="flex justify-center items-center">
            <RoundedBtn
              handleClick={() => {
                toast.info("No more posts to load please try again later.");
              }}
              icon={
                <BiLoader size={25} className="text-primary mx-1 inline " />
              }
              inputValue=""
              text="Load more"
            />
          </div>
        </GridCols>
      </Grid>
    </Section>
  );
}

export default Blog;
