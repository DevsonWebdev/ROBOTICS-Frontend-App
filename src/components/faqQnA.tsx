import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { BsCaretUp, BsCaretDown } from "react-icons/bs";
import SmHeading from "../components/smHeading";
import SmText from "../components/smText";
import Flex from "../layout/flex";

function FaqQnA(props: {
  faq: {
    id: string;
    question: string;
    answer: string;
  };
}) {
  const [isFaqOpen, setIsFaqOpen] = useState<boolean>(false);
  const { faq } = props;
  const { question, answer, id } = faq;
  return (
    <div
      className="
            w-full"
    >
      <Flex
        itemsStyle="items-center"
        justStyle="justify-between "
        others="bg-secondary/60 px-1 mb-1 rounded-sm max-lg:flex-row shrink-0 flex-grow-0"
      >
        <SmHeading
          text={`${question}`}
          styles="max-md:text-[1rem] text-primary "
        />
        {isFaqOpen ? (
          <BsCaretUp
            role=" button"
            onClick={() => setIsFaqOpen(false)}
            size={35}
            className="m-1 cursor-pointer text-primary  max-lg:text-md size-12  hover:opacity-80 "
          />
        ) : (
          <BsCaretDown
            role=" button"
            onClick={() => setIsFaqOpen(true)}
            size={35}
            className="m-1 cursor-pointer text-primary max-lg:text-md size-12  hover:opacity-80 "
          />
        )}
      </Flex>
      <AnimatePresence mode="wait">
        {isFaqOpen && (
          <motion.div
            key={id}
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ y: -5 }}
            transition={{ duration: 0.15 }}
            className="bg-primary/30  p-3 w-full   "
          >
            <SmText text={`${answer}`} styles="indent-6 text-secondary" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default FaqQnA;
