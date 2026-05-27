import { BiChevronUp } from "react-icons/bi";
import SmHeading from "./smHeading";
import MdText from "./mdText";
import LgText from "./lgText";
import Flex from "../layout/flex";
import { motion } from "framer-motion";
import { fadeUp } from "../utils/motion/scrollReveal";
type CardProps = {
  numberValue: string;
  icon: React.ReactNode;
  cardTitle: string;
  cardText: string;
  styles: string;
};
function Card(props: CardProps) {
  const { numberValue, icon, cardTitle, cardText, styles } = props;

  return (
    <motion.div
      {...fadeUp()}
      className={`lg:ms-10 max-lg:mb-4 max-lg: max-lg:bordder-[2px] border-[5px] border-accent bg-secondary text-white p-5 rounded-lg w-full lg:w-[30%] relative ${styles}`}
    >
      <Flex
        justStyle="justify-center"
        itemsStyle="items-center"
        others="w-full "
      >
        {icon}
      </Flex>
      <LgText
        text={numberValue}
        styles="text-center font-tech text-5xl font-bold mb-2"
      />
      <SmHeading text={cardTitle} styles="text-center mb-2 font-tech" />
      <MdText text={cardText} styles="mb-5" />
      <Flex
        justStyle="justify-center"
        itemsStyle="items-center"
        others="border-2 border-primary absolute left-[50%] translate-x-[-50%] -bottom-4 bg-secondary  right-2 size-10 rounded-full cursor-pointer"
      >
        <BiChevronUp size={30} className="text-primary " />
      </Flex>
    </motion.div>
  );
}

export default Card;
