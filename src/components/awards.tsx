import { SwiperSlide } from "swiper/react";
import SwiperUi from "./swiper";
import TextCard from "./textCard";
import SmHeading from "./smHeading";
import MdHeading from "./mdHeading";
import MdText from "./mdText";
import Section from "./section";
import awardsData from "../assets/devData/awards.json";

type AwardsData = {
  awards: {
    id: string;
    title: string;
    context: string;
    year: number;
    organization: string;
  }[];
};
function Awards() {
  const { awards }: AwardsData = awardsData;
  return (
    <Section styles="awards py-3">
      <MdHeading text="Awards won" styles="text-secondary" />
      <SwiperUi slides={4} space={20}>
        {awards.map(({ id, title, context, year, organization }) => (
          <SwiperSlide className="mb-5" key={id}>
            <TextCard
              styles="text-center shadow-none py-4 h-full"
              flexStyles="items-center"
            >
              <MdHeading text={title} styles=" text-accent text-xl" />
              <SmHeading
                text={`${year}`}
                styles="text-primary rounded-md bg-accent p-2"
              />
              <SmHeading text={organization} styles="text-secondary/50" />
              <MdText text={context} styles="text-secondary" />
            </TextCard>
          </SwiperSlide>
        ))}
      </SwiperUi>
    </Section>
  );
}

export default Awards;
