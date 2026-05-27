import { BiUser } from "react-icons/bi";
import { motion } from "framer-motion";
import { SwiperSlide } from "swiper/react";
import { toast } from "react-toastify";
import { useState } from "react";
//
import TestimonialCard from "../components/testimonialCard";
import Intro from "../components/intro";
import testimonialData from "../assets/devData/testimonials.json";
import Section from "../components/section";
import SwiperUi from "../components/swiper";
import MdHeading from "../components/mdHeading";
import Flex from "../layout/flex";
import Form from "../components/Form";
import Input from "../components/input";
import TextInput from "../components/textInput";
import SubmitInput from "../components/submitInput";
import CheckBoxInput from "../components/checkBox";
import { fadeUp } from "../utils/motion/scrollReveal";
import FileInput from "../components/FileInput";
function Testimonial() {
  const [imageErrorMessage, setImageErrorMessage] = useState<string>("");
  const [nameErrorMessage, setNameErrorMessage] = useState<string>("");
  const [industryErrorMessage, setIndusryErrorMessage] = useState<string>("");
  const [userTestimonialessage, setUserTestimonialErrorMessage] =
    useState<string>("");
  const [checkboxErrorMessage, setCheckboxErrorMessage] =
    useState<boolean>(false);
  const handleTestimonialSubmitData = (inputsData: object): boolean => {
    const inputValues: {
      testimonial: { message: string; data: string };
      industry: { message: string; data: string };
      isChecked: { isChecked: boolean; message: string };
      image: { message: string; data: string };
      fullname: { message: string; data: string };
    } = inputsData;
    const { testimonial, industry, isChecked, image, fullname } = inputValues;
    let isValidated: boolean = false;
    //
    setUserTestimonialErrorMessage(testimonial.message);
    setCheckboxErrorMessage(isChecked.message);
    setImageErrorMessage(image.message);
    setIndusryErrorMessage(industry.message);
    setNameErrorMessage(fullname.message);
    if (
      testimonial.message === "" &&
      isChecked.message === "" &&
      image.message === "" &&
      fullname.message === "" &&
      industry.message === ""
    ) {
      toast.success("Thank you for commenting on our robots");
      isValidated = true;
    }
    return isValidated;
  };
  const iconStyles: object = {
    size: 23,
  };
  return (
    <Section styles="Testimonial">
      <Intro
        heading="Our success Stories"
        introText="Discover how we have helped individuals and businesses alike to thrive and succeed in their endeavors. Read our testimonials to see the impact we've made and the results we've achieved for our clients."
      />
      <SwiperUi slides={3} space={30}>
        {testimonialData.map(
          ({ id, imgSrc, userText, userName, useCaseTitle }) => (
            <SwiperSlide className="my-10">
              <motion.div {...fadeUp(false)}>
                <TestimonialCard
                  imgSrc={imgSrc}
                  text={userText}
                  userName={userName}
                  useCaseTitle={useCaseTitle}
                  key={id}
                />
              </motion.div>
            </SwiperSlide>
          ),
        )}
      </SwiperUi>
      <motion.div {...fadeUp()} className="w-full">
        <Flex itemsStyle="items-center" justStyle="justify-center" others="">
          <MdHeading
            text="Be the next to give us your opinion"
            styles="text-secondary"
          />
        </Flex>
        <Form
          handleSubmitData={handleTestimonialSubmitData}
          inputDataNumber={5}
          styles="mx-5 md:mx-12"
        >
          <FileInput
            errorMessage={imageErrorMessage}
            labelStyles=""
            inputType="file"
            kind="image"
            label="Your image"
            holderText="Tap to upload your image"
            styles=""
          />
          <Input
            errorMessage={nameErrorMessage}
            labelStyles=""
            inputType="text"
            kind="fullname"
            label="Full name"
            holderText="Your name"
            icon={<BiUser {...iconStyles} className="text-accent" />}
            styles=""
          />
          <Input
            errorMessage={industryErrorMessage}
            labelStyles=""
            inputType="text"
            kind="industry"
            label="Indusrial sector"
            holderText="Your industrial sector eg.construction"
            icon={null}
            styles=""
          />

          <TextInput
            errorMessage={userTestimonialessage}
            kind="testimonial"
            label="Testimonial"
            holderText="Type your testimony here"
            styles=""
          />
          <CheckBoxInput
            errorMessage={checkboxErrorMessage}
            kind="checkbox"
            label="I here by agree to our privacy terms."
            styles=""
            textStyles=""
          />
          <SubmitInput
            inputType="submit"
            label="Submit"
            styles="inline-block"
            kind="submit"
          />
        </Form>
      </motion.div>
    </Section>
  );
}

export default Testimonial;
