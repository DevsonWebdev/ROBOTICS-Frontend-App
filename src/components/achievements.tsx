"use client";
import { useState } from "react";
import { SwiperSlide } from "swiper/react";
import { BiCaretDown, BiCaretUp } from "react-icons/bi";
import { motion, AnimatePresence } from "framer-motion";
//
import Section from "./section";
import TextCard from "./textCard";
import SmHeading from "./smHeading";
import MdHeading from "./mdHeading";
import AchBtn from "./achBtn";
import SwiperUi from "./swiper";
import MdText from "./mdText";
import achivData from "../assets/devData/achievements.json";
import { fadeDown } from "../utils/motion/scrollReveal";
function Achievements() {
  const categories = achivData.roboticIndustryAchievements.categories;
  const initialCategory = [...categories[0].achievements];
  const [achieved, setAchieved] = useState(initialCategory);
  const [currentAch, setCurrentAch] = useState<string>("manufacturing");
  const [isDropdownActive, setIsDropdownActive] = useState<boolean>(false);

  const changeCategory = (inputValue: string): void => {
    const categoryId = inputValue;
    setCurrentAch(categoryId);
    const category =
      categories.find((cat) => cat.id === categoryId) || initialCategory;
    const { achievements } = category;
    setAchieved(achievements);
    setIsDropdownActive(false);
  };

  return (
    <Section styles="achievements">
      <MdHeading text="Our Achievements" styles="text-secondary" />
      <div className="w-full relative">
        <button
          onClick={() => setIsDropdownActive(!isDropdownActive)}
          className="px-3 py-1 text-primary font-semibold font-orbt rounded-2xl bg-accent"
        >
          Categories
          {isDropdownActive ? (
            <BiCaretUp size={25} className="inline text-primary " />
          ) : (
            <BiCaretDown size={25} className="inline text-primary " />
          )}
        </button>
        <p className="ms-2 border-2 border-accent px-3 py-1 text-accent font-semibold font-orbt rounded-2xl bg-primary inline">
          {currentAch}
        </p>
        <AnimatePresence mode="wait">
          {isDropdownActive && (
            <motion.div
              style={{
                direction: "rtl",
                scrollbarWidth: "thin",
                scrollbarColor: "#006bdf",
              }}
              className="bg-secondary flex flex-col justify-start items-start p-2 rounded-xl shadow shadow-accent/20 h-[20rem] overflow-y-auto absolute top-9 left-12 z-50"
              {...fadeDown(false)}
            >
              {categories.map((category) => (
                <AchBtn
                  icon={category.icon}
                  text={category.id}
                  key={category.id}
                  styles="mb-1 p-1  w-full  text-white"
                  handleClick={changeCategory}
                  currentAch={currentAch}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <SwiperUi slides={4} space={30}>
          {achieved.map((ach) => (
            <SwiperSlide className="mb-6" key={ach.id}>
              <TextCard
                styles="text-center shadow-none p-2"
                flexStyles="items-center "
              >
                <MdHeading text={ach.title} styles=" text-accent text-xl" />
                <SmHeading
                  text={`${ach.year}`}
                  styles="text-primary rounded-md p-1 bg-accent"
                />
                <MdText text={ach.description} styles="text-secondary" />
              </TextCard>
            </SwiperSlide>
          ))}
        </SwiperUi>
      </div>
    </Section>
  );
}

export default Achievements;
