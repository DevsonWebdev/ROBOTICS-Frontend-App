import LgHeading from "./lgHeading";
import MdText from "./mdText";
function Intro({ heading, introText }: { heading: string; introText: string }) {
  return (
    <div className="text-center w-full ">
      <LgHeading text={heading} />
      <MdText text={introText} styles="text-center py-3 text-gray-500" />
    </div>
  );
}

export default Intro;
