import { BsRobot, BsRocketTakeoff, BsCheckSquare } from "react-icons/bs";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import LgHeading from "../components/lgHeading";
import LgText from "../components/lgText";
import Flex from "../layout/flex";
import Card from "../components/card";
import LinkBtn from "../components/link";
import RoundedImg from "../components/roundedImg";
import { fadeOut, fadeDown, fadeUp } from "../utils/motion/scrollReveal";
function Header() {
  const partners = [
    { imgSrc: "/partners/partner-logo-1.png" },
    { imgSrc: "/partners/partner-logo-2.png" },
    { imgSrc: "/partners/partner-logo-3.png" },
    { imgSrc: "/partners/partner-logo-4.png" },
    { imgSrc: "/partners/partner-logo-5.png" },
    { imgSrc: "/partners/partner-logo-6.png" },
  ];
  const breakpoints = {
    320: {
      slidesPerView: 2,
      spaceBetween: 10,
    },
    720: {
      slidesPerView: 3,
      spaceBetween: 15,
    },
    1024: {
      slidesPerView: 4,
      spaceBetween: 20,
    },
  };
  return (
    <>
      <header className="mt-14 h-auto px-10 text-white p-4 ">
        <Flex
          justStyle="justify-center"
          itemsStyle="items-center"
          others="h-auto  "
        >
          <motion.div
            {...fadeOut()}
            className="text-center p-10 lg:text-start w-full lg:w-auto mb-10 lg:mb-0"
          >
            <LgHeading styles="" text="Step Into The" />
            <LgHeading styles="" text="World's Future With" />
            <LgHeading styles="" text="Robots & Humanoids " />
          </motion.div>

          <div className="size-60">
            <Swiper
              modules={[Autoplay, Pagination]}
              loop={true}
              autoplay={{ delay: 2000, disableOnInteraction: false }}
              speed={2000}
              slidesPerView={1}
              spaceBetween={20}
              className="  py-3 px-5 size-60 rounded-2xl bg-secondary/50 object"
            >
              <SwiperSlide className="p-1">
                <motion.div {...fadeUp(false)}>
                  <RoundedImg
                    src="/robots/header-img-1.webp"
                    alt="white male humanoid robot"
                    styles=" rounded-none size-[13.5rem] object-scale-down "
                  />
                </motion.div>
              </SwiperSlide>
              <SwiperSlide className="p-1">
                <motion.div {...fadeUp(false)}>
                  <RoundedImg
                    src="/robots/header-img-2.webp"
                    alt="white male humanoid robot"
                    styles=" rounded-none  size-[13.5rem] object-scale-down"
                  />
                </motion.div>
              </SwiperSlide>
              <SwiperSlide className="p-1">
                <motion.div {...fadeUp(false)}>
                  <RoundedImg
                    src="/robots/header-img-3.webp"
                    alt="white male humanoid robot"
                    styles=" rounded-none size-[13.5rem] object-scale-down"
                  />
                </motion.div>
              </SwiperSlide>
            </Swiper>
          </div>
        </Flex>

        <motion.div {...fadeDown()} className="w-full ">
          <LgText
            styles="lg:ms-10 lg:w-[60%]"
            text="Explore the cutting edge of robots designed to transform human lives and industries.Automate your workflow with our advanced humanoid solutions."
          />
        </motion.div>
        <Flex
          justStyle="justify-center"
          itemsStyle="items-center"
          others="w-full  max-md:px-5 lg:px-15 mt-10 lg:ms-10"
        >
          <Card
            styles="lg:-mb-[5rem]"
            numberValue="200+"
            cardTitle="Robots in Action"
            cardText="200+ Robots enhancing education,healthcare, and manufacturing worldwide."
            icon={<BsRobot size={60} className=" text-primary" />}
          />

          <Card
            styles="lg:-mt-[1.5rem]"
            numberValue="200+"
            cardTitle="Faster Task Completion"
            cardText="Ai Robots speed up tasks by 50% compared to traditional methods, boosting productivity and efficiency."
            icon={<BsRocketTakeoff size={60} className=" text-primary" />}
          />

          <Card
            styles="lg:-mt-[15rem]"
            numberValue="200+"
            cardTitle="Operation Accuracy"
            cardText="Ai Robots achieve 99% accuracy in operations, minimizing errors and maximizing precision across various robotic applications ."
            icon={<BsCheckSquare size={60} className=" text-primary" />}
          />
        </Flex>
        <Flex
          justStyle="justify-center"
          itemsStyle="items-center"
          others=" my-10 text-lg max-lg:flex-row"
        >
          <LinkBtn
            icon={""}
            text="Explore our robots"
            isBtn={true}
            where="/products"
            styles=" lg:px-6 font-bold text-sm lg:me-4 lg:text-base"
          />
        </Flex>
      </header>
      <div className="w-full mb-3 ">
        <LgHeading text="Our partners" styles="text-center mb-2" />
        <Swiper
          breakpoints={breakpoints}
          modules={[Autoplay, Pagination]}
          loop={true}
          autoplay={{ delay: 0, disableOnInteraction: false }}
          speed={2000}
          className=" bg-dark py-3 px-5"
        >
          {partners.map((partner, i) => (
            <SwiperSlide
              className="flex justify-center items-center shrink-0 grow-0"
              key={`partner-${i}`}
            >
              <RoundedImg
                src={partner.imgSrc}
                alt={`partner-${i}`}
                styles="m-0 py-2 rounded-none "
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
}
export default Header;
