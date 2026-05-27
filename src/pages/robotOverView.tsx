import { useParams } from "react-router-dom";
import Section from "../components/section";
import MdHeading from "../components/mdHeading";
import SmHeading from "../components/smHeading";
import SmText from "../components/smText";
import RoundedImg from "../components/roundedImg";
import Grid from "../layout/grid";
import GridCols from "../components/gridColumns";
type Robot = {
  id: string;
  imgSrc: string;
  name: string;
  category: string;
  description: string;
  advantages: string[];
};
import robots from "../assets/devData/robotsData.json";

function RobotView() {
  const { robotId } = useParams();
  const allRobots = [...robots.officeRobots, ...robots.industryRobots];
  const robot: Robot = allRobots?.find((rob) => rob.id === robotId) || {};
  return (
    <Section styles="product-overview text-secondary">
      <Grid columnNumb="md:grid-cols-6">
        <GridCols styles=" md:col-start-2  md:col-span-4 ">
          <MdHeading text={robot.name} styles="text-accent my-2" />
          <p className="py-1 ms-auto">
            <span className="text-primary rounded-2xl px-3 py-1 leading-2 bg-accent">
              {robot.category}
            </span>
          </p>
          <RoundedImg
            src={robot.imgSrc}
            alt={`Image for ${robot.name}`}
            styles="rounded-md bg-secondary/20 size-[300px]"
          />

          <SmHeading text="Description" styles="text-accent mt-2" />
          <SmText text={robot.description} styles="" />
          <SmHeading
            text={`Why should you chose ${robot.name}?`}
            styles="text-accent"
          />
          {robot.advantages?.map((advantage, i) => (
            <SmText key={`advant-robot-${i}`} text={advantage} styles="" />
          ))}
        </GridCols>
      </Grid>
    </Section>
  );
}

export default RobotView;
