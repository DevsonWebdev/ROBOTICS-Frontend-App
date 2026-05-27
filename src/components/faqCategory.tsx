import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaMinusCircle, FaPlusCircle } from "react-icons/fa";
import Flex from "../layout/flex";
import MdText from "../components/mdText";
import MdHeading from "../components/mdHeading";
import SmHeading from "./smHeading";
import FaqQnA from "./faqQnA";
function FaqCategory(props: {
  category: {
    id: string;
    category: string;
    headline: string;
    description: string;
    faqs: {
      id: string;
      question: string;
      answer: string;
    }[];
  };
}) {
  const [isCategoryOpen, setIsCategoryOpen] = useState<boolean>(false);
  const { category } = props;
  const { id, headline, description, faqs, category: categoryType } = category;
  return (
    <div
      className="
        w-full mb-2   "
    >
      <Flex
        itemsStyle="items-center "
        justStyle="justify-between "
        others="bg-accent rounded-md  px-2 max-lg:flex-row shrink-0 flex-grow-0 align-middle"
      >
        <MdHeading
          text={`${categoryType}`}
          styles="text-primary max-lg:text-md text-xl  py-0 mb-0  align-middle  inline-block"
        />

        {isCategoryOpen ? (
          <FaMinusCircle
            role=" button"
            onClick={() => setIsCategoryOpen(false)}
            size={40}
            className=" m-1 cursor-pointer text-primary hover:text-secondary hover:opacity-80 inline-block"
          />
        ) : (
          <FaPlusCircle
            role=" button"
            onClick={() => setIsCategoryOpen(true)}
            size={40}
            className="rounded-full m-1 cursor-pointer text-primary hover:text-secondary hover:opacity-80 inline-block"
          />
        )}
      </Flex>
      <AnimatePresence mode="wait">
        {isCategoryOpen && (
          <motion.div
            key={id}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="bg-accent/20 mt-1 px-1 py-3 rounded-b-2xl s w-full "
          >
            <SmHeading text={`${headline}`} styles="text-accent/80 " />
            <MdText text={`${description}`} styles="text-secondary indent-8" />
            {faqs.map((faq) => (
              <FaqQnA key={faq.id} faq={faq} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default FaqCategory;
