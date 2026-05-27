import Section from "../components/section";
import LgHeading from "../components/lgHeading";
import RoundedImg from "../components/roundedImg";
import FaqCategory from "../components/faqCategory";

import faqsData from "../assets/devData/faqs.json";

function Faq() {
  return (
    <Section styles="faqs  bg-accent/10">
      <div className="w-full relative  h-[40vh] lg:h-[20vh]   before:absolute before:top-0 before:bottom-0 before:left-0 before:right-0 before:bg-dark/50 before:z-20">
        <RoundedImg
          src="/backgrounds/faqs.jpg"
          alt="privacy policy robot"
          styles="w-full  rounded-none  h-[40vh] lg:h-[20vh]   "
        />
        <LgHeading
          text="Frequently asked Questions"
          styles="text-white  absolute top-[50%] left-[50%]  [transform:translate(-50%,-50%)] z-50"
        />
      </div>
      <div className="w-full my-3 bg-primary p-3 md:px-10">
        {faqsData.map((category) => (
          <FaqCategory key={category.id} category={category} />
        ))}
      </div>
    </Section>
  );
}

export default Faq;
