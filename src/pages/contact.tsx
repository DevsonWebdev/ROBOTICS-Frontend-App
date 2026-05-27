import { toast } from "react-toastify";
import { useState } from "react";
import Grid from "../layout/grid";
import MdHeading from "../components/mdHeading";
import SmText from "../components/smText";
import Flex from "../layout/flex";
import Form from "../components/Form";
import Input from "../components/input";
import TextInput from "../components/textInput";
import SubmitInput from "../components/submitInput";
import CheckBoxInput from "../components/checkBox";
import { BsEnvelope, BsPhone } from "react-icons/bs";
import { BiUser } from "react-icons/bi";
function Contact() {
  const [emailErrorMessage, setEmailErrorMessage] = useState<string>("");
  const [nameErrorMessage, setNameErrorMessage] = useState<string>("");
  const [phoneErrorMessage, setPhoneErrorMessage] = useState<string>("");
  const [userMessageErrorMessage, setUserMessageErrorMessage] =
    useState<string>("");
  const [checkboxErrorMessage, setCheckboxErrorMessage] =
    useState<boolean>(false);

  const handleEmailSubmitData = (inputsData: object): boolean => {
    let isValidated: boolean = false;
    const { email, isChecked, phone, message, fullname } = inputsData;
    setEmailErrorMessage(email.message);
    setCheckboxErrorMessage(isChecked.message);
    setUserMessageErrorMessage(message.message);
    setPhoneErrorMessage(phone.message);
    setNameErrorMessage(fullname.message);
    if (
      email.message === "" &&
      isChecked.message === "" &&
      message.message === "" &&
      fullname.message === "" &&
      phone.message === ""
    ) {
      toast.success(
        "Thank you for contact us we shall respond to you with in 24 hours",
      );
      isValidated = true;
    }
    
    return isValidated;
  };
  const iconStyles: object = {
    size: 23,
  };
  return (
    <div className="px-10 max-md:pt-12 lg:h-screen flex items-center justify-center">
      <Grid columnNumb=" lg:grid-cols-2">
        <div className="max-md:pt-12 w-full">
          <MdHeading text="Let's get in touch" styles="font-tech" />
          <SmText text="Or just get in touch manually via " styles="mt-2" />
          <a className="no-underline text-accent text-lg" href="mailto:">
            Robx@gmail.com
          </a>
          <Flex justStyle="justify-center" itemsStyle="items-center" others="">
            <img
              src="./robots/flying-office-robot-pink.webp"
              className="size-20 lg:animate-bounce lg:motion-safe:transform-none motion-safe:transition-transform duration-1000 lg:size-80 object-cover"
              alt="Image of robot saying hello"
            />
          </Flex>
        </div>
        <div className="w-full">
          <Form
            handleSubmitData={handleEmailSubmitData}
            inputDataNumber={5}
            styles=""
          >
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
              errorMessage={emailErrorMessage}
              labelStyles=""
              inputType="email"
              kind="email"
              label="Email"
              holderText="example@gmail.com"
              icon={<BsEnvelope {...iconStyles} className="text-accent" />}
              styles=""
            />
            <Input
              errorMessage={phoneErrorMessage}
              labelStyles=""
              inputType="tel"
              kind="phone"
              label="Phone number"
              holderText="+256700000000"
              icon={<BsPhone {...iconStyles} className="text-accent" />}
              styles=""
            />
            <TextInput
              errorMessage={userMessageErrorMessage}
              kind="message"
              label="Message"
              holderText="Type your message here"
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
        </div>
      </Grid>
    </div>
  );
}

export default Contact;
