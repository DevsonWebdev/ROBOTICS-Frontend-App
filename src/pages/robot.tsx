import Section from "../components/section";
import RoundedImg from "../components/roundedImg";
import TextCard from "../components/textCard";
import Grid from "../layout/grid";
import GridCols from "../components/gridColumns";
import LinkBtn from "../components/link";
import MdHeading from "../components/mdHeading";
import { BsRobot } from "react-icons/bs";
import robots from "../assets/devData/robotsData.json";
function Robots() {
  const { officeRobots, industryRobots } = robots;
  return (
    <Section styles="products">
      <MdHeading text="Office robots" styles="text-secondary" />
      <Grid columnNumb=" max-md:grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 ">
        {officeRobots?.map((rob) => (
          <GridCols key={`rob-${rob.id}`} styles="">
            <TextCard
              styles=" inverted bg-secondary/20 shadow-none"
              flexStyles=""
            >
              <RoundedImg styles="" src={rob.imgSrc} alt={rob.name} />
              <LinkBtn
                icon={<BsRobot size={20} className="text-priamry ms-4" />}
                text="Explore"
                styles="ms-auto me-auto mb-3"
                isBtn={true}
                where={`/view-robot/${rob.id}`}
              />
            </TextCard>
          </GridCols>
        ))}
      </Grid>

      <MdHeading text="Industrial robots" styles="text-secondary mt-3" />
      <Grid columnNumb=" max-md:grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 ">
        {industryRobots?.map((rob) => (
          <GridCols key={`robot-${rob.id}`} styles="">
            <TextCard
              styles="relative inverted-2  overflow-hidden"
              flexStyles="overflow-hidden"
            >
              <RoundedImg
                styles="  h-[250px] lg:h-[350px] object-cover "
                src={rob.imgSrc}
                alt={rob.name}
              />
              <LinkBtn
                icon={<BsRobot size={20} className="text-priamry ms-4" />}
                text="Explore"
                styles="absolute bottom-6 left-7 right-7"
                isBtn={true}
                where={`/view-robot/${rob.id}`}
              />
            </TextCard>
          </GridCols>
        ))}
      </Grid>
    </Section>
  );
}

export default Robots;
