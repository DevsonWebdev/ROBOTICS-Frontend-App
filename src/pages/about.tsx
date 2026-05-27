import { useEffect } from "react";
import { SwiperSlide } from "swiper/react";
import Section from "../components/section";
import MdHeading from "../components/mdHeading";
import SmHeading from "../components/smHeading";
import Grid from "../layout/grid";
import GridCols from "../components/gridColumns";
import TextCard from "../components/textCard";
import SmText from "../components/smText";
import MapUi from "../components/mapUi";
import Achievements from "../components/achievements";
import SwiperUi from "../components/swiper";
import CircleImg from "../components/circleImg";
import Awards from "../components/awards";
import CustBtn from "../components/customBtn";
import teamData from "../assets/devData/team.json";
import aboutData from "../assets/devData/aboutUs.json";
import { BsPersonFill } from "react-icons/bs";
import { useState } from "react";
import Modal from "../components/modal";
import { motion } from "framer-motion";
import { fadeUp } from "../utils/motion/scrollReveal";

type MemberType = {
  id: string;
  name: string;
  role: string;
  imageSrc: string;
  bio: string;
  education: string;
  joined: number;
  location: string;
  linkedin: string;
  humanoidContribution: string;
};
function About() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentMember, setCurrentMember] = useState({} as MemberType);
  const { members } = teamData.teamMembers;
  const handleModal = (input: string | number): void => {
    if (typeof input === "string") {
      const memberToView = members.find((mem) => mem.id === input);
      setIsModalOpen(false);
      setCurrentMember(memberToView);
      setIsModalOpen(true);
    }
  };
  const closeModal = () => setIsModalOpen(false);
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isModalOpen]);
  const { vision, dream, introduction, history, mission, values } =
    aboutData.aboutUs;

  return (
    <Section styles="About-us">
      <Modal
        member={currentMember}
        handleClick={closeModal}
        isOpen={isModalOpen}
      />
      <Grid columnNumb=" md:grid-cols-2 lg:grid-cols-4">
        <GridCols styles="md:col-span-2 ">
          <TextCard styles="p-3" flexStyles="">
            <motion.div {...fadeUp()}>
              <SmHeading
                text="Let's introduce ourselves"
                styles=" me-auto text-secondary"
              />
              <MdHeading
                text={introduction.headline}
                styles=" text-accent w-[80%]"
              />
              <SmText
                text={introduction.body}
                styles="opacity-80 leading-12 "
              />
            </motion.div>
          </TextCard>
        </GridCols>
        <GridCols styles="md:col-span-2 ">
          <TextCard styles="p-3" flexStyles="">
            <motion.div {...fadeUp()}>
              <MdHeading text={vision.headline} styles=" text-accent w-[60%]" />
              <SmText text={vision.details} styles="opacity-80 " />
              <SmHeading text="Statement" styles=" me-auto text-accent/80" />
              <SmText text={vision.statement} styles="opacity-80 " />
              <SmHeading
                text="The humanoid perspective"
                styles=" me-auto text-accent/80"
              />
              <SmText text={vision.statement} styles="opacity-80 " />
            </motion.div>
          </TextCard>
        </GridCols>
        <GridCols styles="md:col-span-2 lg:col-span-4">
          <TextCard styles="p-3" flexStyles="">
            <SmHeading text="Our Dream" styles=" me-auto text-secondary" />
            <MdHeading text={dream.headline} styles=" text-accent w-[60%] " />
            <SmText text={dream.body} styles="opacity-80 " />
            <SmHeading text="Our future goals" styles=" text-accent " />
            {dream.futureGoals.map(({ goal, year }, i) => (
              <div className="w-full" key={`${year}-${i}`}>
                <SmHeading text={`${year}`} styles=" me-auto text-accent/80" />
                <SmText text={goal} styles="opacity-80 " />
              </div>
            ))}
          </TextCard>
        </GridCols>
        <GridCols styles="md:col-span-2 lg:col-span-4">
          <TextCard styles="p-3" flexStyles="">
            <MdHeading text={mission.headline} styles=" text-accent w-[60%]" />
            <SmText text={mission.statement} styles="opacity-80 " />
            <SmHeading text="Pillars" styles=" me-auto text-accent/80" />
            {mission.pillars.map((pillar) => (
              <div className="w-full" key={pillar.id}>
                <SmHeading
                  text={`${pillar.title}`}
                  styles=" me-auto text-accent/80"
                />
                <SmText text={pillar.description} styles="opacity-80 " />
              </div>
            ))}
          </TextCard>
        </GridCols>
        <GridCols styles="md:col-span-2 lg:col-span-4">
          <TextCard styles="p-3" flexStyles="">
            <SmHeading text="Our History" styles=" me-auto text-secondary" />
            <MdHeading text={history.headline} styles=" text-accent w-[60%]" />
            <SmText text={history.summary} styles="opacity-80 " />
            <SmHeading text="Milestones" styles=" me-auto text-accent/80" />
            {history.milestones.map((milestone) => (
              <div className="w-full" key={milestone.id}>
                <SmHeading
                  text={`${milestone.title}`}
                  styles=" me-auto text-accent/80"
                />
                <SmHeading
                  text={`${milestone.year}`}
                  styles=" me-auto text-accent/80"
                />
                <SmText text={milestone.description} styles="opacity-80 " />
              </div>
            ))}
          </TextCard>
        </GridCols>
        <GridCols styles="md:col-span-2 lg:col-span-4">
          <TextCard styles="p-3" flexStyles="">
            <SmHeading text="Our Values" styles=" me-auto text-secondary" />
            <MdHeading text={values.headline} styles=" text-accent w-[60%]" />
            {values.items.map((item) => (
              <div className="w-full" key={item.id}>
                <SmHeading
                  text={`${item.title}`}
                  styles=" me-auto text-accent/80"
                />
                <SmText text={item.description} styles="opacity-80 " />
              </div>
            ))}
          </TextCard>
        </GridCols>
        <GridCols styles="md:col-span-2 lg:col-span-4">
          <motion.div {...fadeUp()}>
            <Awards />
          </motion.div>
        </GridCols>
        <GridCols styles="md:col-span-2 lg:col-span-4">
          <motion.div {...fadeUp()}>
            <Achievements />
          </motion.div>
        </GridCols>
        <GridCols styles="md:col-span-2  lg:col-span-4 ">
          <motion.div {...fadeUp()}>
            <MdHeading
              text=" Meet Our Dedicated Team Of Creators, Innovators and Experts"
              styles="lg:w-[50%]  text-secondary"
            />
            <SwiperUi slides={4} space={20}>
              {members.map((member, i) => (
                <SwiperSlide key={`member-${i}`} className="mb-5">
                  <TextCard
                    styles="text-center bg-accent/10 shadow-none"
                    flexStyles="justify-center items-center  "
                  >
                    <CircleImg
                      styles=""
                      alt={member.name}
                      src={`./${member.imageSrc}`}
                    />
                    <MdHeading
                      text={member.name}
                      styles=" text-accent text-lg"
                    />

                    <SmHeading
                      text={member.role}
                      styles="ms-auto me-auto  text-gray-400"
                    />

                    <CustBtn
                      handleClick={handleModal}
                      text="know more"
                      styles="hover:text-primary"
                      input={member.id}
                    >
                      <BsPersonFill size={20} className="mx-1 text-primary" />
                    </CustBtn>
                  </TextCard>
                </SwiperSlide>
              ))}
            </SwiperUi>
          </motion.div>
        </GridCols>
        <GridCols styles="md:col-span-2 lg:col-span-4 text-center rounded-md">
          <motion.div {...fadeUp()}>
            <MdHeading
              text="Know Where To Find Us"
              styles="text-secondary py-2 "
            />
            <MapUi />
          </motion.div>
        </GridCols>
      </Grid>
    </Section>
  );
}

export default About;
