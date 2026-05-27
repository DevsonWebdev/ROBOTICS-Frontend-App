import Grid from "../layout/grid";
import LinkBtn from "../components/link";
import NavMenuList from "../components/navMenuList";
import Form from "../components/Form";
import Input from "../components/input";
import SubmitInput from "../components/submitInput";
import SmHeading from "../components/smHeading";
import CheckBoxInput from "../components/checkBox";
import SmText from "../components/smText";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
import { BsTiktok, BsPinterest, BsGithub } from "react-icons/bs";
import { useState } from "react";
import { toast } from "react-toastify";
//
function Footer() {
  const [emailErrorMessage, setEmailErrorMessage] = useState<string>("");
  const [checkboxErrorMessage, setCheckboxErrorMessage] = useState<string>("");
  const currentYear: number = new Date().getFullYear();
  const otherInfor = [
    { sect: "Faqs", link: "/faqs" },
    { sect: "Privacy policy", link: "/privacy-policy" },
    { sect: "Terms and conditions", link: "/ts&cs" },
  ];
  const handleEmailSubmitData = (inputsData: object): boolean => {
    let isValidated: boolean = false;
    const { email, isChecked } = inputsData;
    setEmailErrorMessage(email.message);
    setCheckboxErrorMessage(isChecked.message);
    if (email.message === "" && isChecked.message === "") {
      toast.success("Thank you for subscribing to our newsletter.");
      isValidated = true;
    }

    return isValidated;
  };
  return (
    <footer className="py-2 max-md:p-3 lg:ps-10 lg:px-20 bg-dark border-t-4  border-t-accent/80  ">
      <Grid columnNumb="lg:grid-cols-3">
        <div className="w-full">
          <SmHeading text="Company" styles=" text-accent" />
          <ul className="flex flex-col justify-start items-start py-2 text-primary list-none">
            {otherInfor.map((infor, i) => (
              <NavMenuList key={`infor-${i}`} styles="m-0">
                <LinkBtn
                  icon=""
                  text={infor.sect}
                  where={infor.link}
                  isBtn={false}
                  styles="text-primary m-0  font-semibold text-xl hover:no-underline hover:text-accent font-mono"
                />
              </NavMenuList>
            ))}
          </ul>
        </div>
        <div className="w-full ">
          <SmHeading
            text="Subscribe to our newsletter"
            styles="text-accent lg:text-center  mb-0"
          />
          <SmText
            text="You will receive news,updtaes and the changes in our way of work plus amazing offers."
            styles="text-primary font-light text-sm px-3"
          />

          <Form
            handleSubmitData={handleEmailSubmitData}
            inputDataNumber={2}
            styles=""
          >
            <Input
              errorMessage={emailErrorMessage}
              icon=""
              kind="email"
              inputType="email"
              styles="rounded-md"
              label="Enter your email"
              holderText="exmple@gmail.com"
              labelStyles="text-primary font-bold"
            />
            <CheckBoxInput
              errorMessage={checkboxErrorMessage}
              kind="checkbox"
              label="I here by agree to our privacy terms."
              styles="text-primary"
              textStyles="text-primary"
            />
            <SmText
              text="We will not share your email"
              styles="text-gray-600 text-center font-light text-sm"
            />
            <SubmitInput
              kind="Submit"
              inputType="submit"
              styles=" duration-200 rounded-md bg-accent/60 hover:bgaccent/70 active:bg-accent"
              label="Submit"
            />
          </Form>
        </div>
        <div className="w-full ">
          <SmHeading
            text="Connect with us  "
            styles=" text-accent  text-center"
          />
          <ul className="flex flex-row flex-nowrap justify-around items-start space-x-4 text-primary list-none">
            <NavMenuList styles="m-0 max-lg:mx-0">
              <LinkBtn
                icon={
                  <FaFacebook
                    size={30}
                    className="hover:text-accent text-primary duration-500"
                  />
                }
                text=""
                where="/"
                isBtn={false}
                styles=""
              />
            </NavMenuList>
            <NavMenuList styles="m-0 max-lg:mx-0">
              <LinkBtn
                icon={
                  <FaTwitter
                    size={30}
                    className="hover:text-accent text-primary duration-500"
                  />
                }
                text=""
                where="/"
                isBtn={false}
                styles=""
              />
            </NavMenuList>
            <NavMenuList styles="m-0 max-lg:mx-0">
              <LinkBtn
                icon={
                  <FaInstagram
                    size={30}
                    className="hover:text-accent text-primary duration-500"
                  />
                }
                text=""
                where="/"
                isBtn={false}
                styles=""
              />
            </NavMenuList>
            <NavMenuList styles="m-0 max-lg:mx-0">
              <LinkBtn
                icon={
                  <FaLinkedin
                    size={30}
                    className="hover:text-accent text-primary duration-500"
                  />
                }
                text=""
                where="/"
                isBtn={false}
                styles=""
              />
            </NavMenuList>

            <NavMenuList styles="m-0 max-lg:mx-0">
              <LinkBtn
                icon={
                  <BsTiktok
                    size={30}
                    className="hover:text-accent text-primary duration-500"
                  />
                }
                text=""
                where="/"
                isBtn={false}
                styles=""
              />
            </NavMenuList>
            <NavMenuList styles="m-0 max-lg:mx-0">
              <LinkBtn
                icon={
                  <BsPinterest
                    size={30}
                    className="hover:text-accent text-primary duration-500"
                  />
                }
                text=""
                where="/"
                isBtn={false}
                styles=""
              />
            </NavMenuList>
            <NavMenuList styles="m-0 max-lg:mx-0">
              <LinkBtn
                icon={
                  <BsGithub
                    size={30}
                    className="hover:text-accent text-primary duration-500"
                  />
                }
                text=""
                where="/"
                isBtn={false}
                styles=""
              />
            </NavMenuList>
          </ul>
        </div>
      </Grid>
      <p className="text-center py-2 text-lg text-primary">
        &copy; {currentYear} copyright RobX All rights reserved
      </p>
      <p className="text-center py-2 text-lg text-primary">
        Built with ❤❤❤ by Devson Bwambale K.
      </p>
    </footer>
  );
}

export default Footer;
