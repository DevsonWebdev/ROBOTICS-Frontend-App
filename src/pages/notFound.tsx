import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import LinkBtn from "../components/link";
import Flex from "../layout/flex";
import { BiSolidHome } from "react-icons/bi";
import Section from "../components/section";
function NotFound() {
  const navigate = useNavigate();

  const goHome = () => {
    setTimeout(() => {
      navigate("/");
    }, 10000);
  };

  useEffect(() => {
    goHome();
  }, []);

  return (
    <Section styles="not-found bg-dark">
      <Flex
        justStyle="justify-center"
        itemsStyle="items-center"
        others="lg:flex-col w-full "
      >
        <p className="leading-8 text-primary py-1 md:w-[50%]">
          This page does not exist or has been moved to another location. You
          will be redirected to the home page shortly. If you are not redirected
          shortly click the
          <span className="text-primary">Go Home</span> button below.
        </p>

        <LinkBtn
          isBtn={true}
          text="Go home"
          where="/"
          icon={<BiSolidHome size={23} className="ms-4" />}
          styles=""
        />
      </Flex>

      <Flex
        justStyle="justify-center"
        itemsStyle="items-center"
        others="flex-col h-[50vh]"
      >
        <img
          src="/page-not-found.svg"
          alt="Page not found"
          className="w-full h-full"
        />
      </Flex>
    </Section>
  );
}

export default NotFound;
