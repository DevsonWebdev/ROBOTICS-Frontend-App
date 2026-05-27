import NavMenu from "../components/navMenu";
import Flex from "../layout/flex";
import NavLogo from "../components/navLogo";
import { FaBars } from "react-icons/fa";
import { BsX } from "react-icons/bs";
import { useContext } from "react";
import { NavContext } from "../utils/context/navBar";
function NavBar() {
  const { isNavOpen, toggleNavBar } = useContext(NavContext);
  return (
    <nav className="lg:h-14  w-full py-2 fixed top-0  left-0 right-0 bg-dark border-b-4 border-b-accent/90 z-[1000]">
      <Flex
        justStyle="lg:justify-between"
        itemsStyle="lg:items-center"
        others="w-screen lg:h-full  px-4 justify-start items-start"
      >
        <NavLogo />
        <NavMenu />
      </Flex>
      <button
        onClick={() => toggleNavBar()}
        type="button"
        className="lg:hidden fixed top-1 right-3 px-4 py-2 cursor-pointer "
      >
        {isNavOpen ? (
          <BsX size={50} className="text-primary " />
        ) : (
          <FaBars size={40} className="text-primary " />
        )}
      </button>
    </nav>
  );
}

export default NavBar;
