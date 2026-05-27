import Flex from "../layout/flex";
import RoundedImg from "./roundedImg";
import SmText from "./smText";
import MdHeading from "./mdHeading";
import SmHeading from "./smHeading";
import { motion, AnimatePresence } from "framer-motion";
import {
  BsLinkedin,
  BsCalendar,
  BsMapFill,
  BsX,
  BsBuilding,
} from "react-icons/bs";

type ModalProps = {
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
function Modal({
  member,
  isOpen,
  handleClick,
}: {
  member: ModalProps;
  isOpen: boolean;
  handleClick: () => void;
}) {
  const {
    name,
    role,
    imageSrc,
    bio,
    education,
    joined,
    location,
    linkedin,
    humanoidContribution,
  } = member;
  const MdDevicetyles: string = "bottom-0 left-0 top-12 right-0 w-full ";
  const lgDeviceStyles: string =
    " md:w-[60%] md:m-10 md:top-[50%] md:left-[50%] md:[transform:translate(-50%,-50%)] ";
  const iconSize: number = 20;
  return (
    <>
      <div
        onClick={() => handleClick()}
        className={`fixed top-0 left-0 bottom-0  right-0  ${isOpen ? "block opacity-100" : "hidden opacity-0"}  bg-accent/30 z-[250]`}
      ></div>
      <AnimatePresence mode="popLayout">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className={`profile-information pb-5 overflow-y-scroll bg-accent/10 z-[300]  ${isOpen ? "block opacity-100" : "hidden opacity-0"} h-[90%] fixed   bg-primary rounded-md p-3 ${MdDevicetyles}  ${lgDeviceStyles}`}
        >
          <Flex
            itemsStyle="items-start"
            justStyle="justify-start"
            others="lg:flex-col"
          >
            <div className="w-full me-auto ">
              <BsX
                onClick={() => handleClick()}
                size={40}
                className="text-accent p-1 rounded-full cursor-pointer hover:bg-accent/50 hover:text-primary "
              />
            </div>
            <div className="w-full ">
              <Flex
                itemsStyle="items-center"
                justStyle="justify-center"
                others="lg:flex-col profile-pics "
              >
                <RoundedImg
                  src={imageSrc}
                  alt={name}
                  styles="border border-acccent/30 object-top size-60"
                />
                <MdHeading text={name} styles="text-accent text-lg mb-0" />
                <SmHeading text={role} styles="text-secondary" />
              </Flex>

              <div className="w-full bio ">
                <SmHeading text="Bio" styles="text-accent" />
                <SmText text={bio} styles="text-secondary" />
              </div>

              <div className="w-full contribution">
                <SmHeading text="Contribution" styles="text-accent" />
                <SmText text={humanoidContribution} styles="text-secondary" />
              </div>
              <Flex
                itemsStyle="items-center"
                justStyle="justify-start"
                others="w-full max-lg:flex-row education"
              >
                <BsBuilding size={iconSize} className="text-accent me-3 " />
                <SmText text={education} styles="text-secondary" />
              </Flex>

              <Flex
                itemsStyle="items-center"
                justStyle="justify-start"
                others="w-full max-lg:flex-row joined-date"
              >
                <BsCalendar size={iconSize} className="text-accent me-3 " />
                <SmText
                  text={` Joined us in ${joined}`}
                  styles="text-secondary"
                />
              </Flex>
              <Flex
                itemsStyle="items-center"
                justStyle="justify-start"
                others="w-full max-lg:flex-row location"
              >
                <BsMapFill size={iconSize} className="text-accent me-3" />
                <SmText
                  text={`Located in ${location}`}
                  styles="text-secondary"
                />
              </Flex>
              <Flex
                itemsStyle="items-center"
                justStyle="justify-start"
                others="w-full max-lg:flex-row linked-profile"
              >
                <BsLinkedin size={iconSize} className="text-accent me-3" />
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg text-accent underline"
                >
                  {linkedin}
                </a>
              </Flex>
            </div>
          </Flex>
        </motion.div>
      </AnimatePresence>
    </>
  );
}

export default Modal;
