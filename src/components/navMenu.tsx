// import { ul } from "framer-motion/client";
import NavMenuLink from "./navMenuLink";
import NavMenuList from "./navMenuList";
import { useContext } from "react";
import { NavContext } from "../utils/context/navBar";
function NavMenu() {
  const { isNavOpen } = useContext(NavContext);
  return (
    <ul
      className={`flex  ${isNavOpen ? " flex-col justify-start items-start" : "max-lg:hidden  "}   lg:justify-center lg:items-center lg:flex-row list-none  h-full lg:me-20 `}
    >
      <NavMenuList styles="">
        <NavMenuLink text="Home" where="/" />
      </NavMenuList>

      <NavMenuList styles="">
        <NavMenuLink text="Robots" where="/robots" />
      </NavMenuList>

      <NavMenuList styles="">
        <NavMenuLink text="Testimonials" where="/testimonials" />
      </NavMenuList>

      <NavMenuList styles="">
        <NavMenuLink text="Blog" where="/blog" />
      </NavMenuList>

      <NavMenuList styles="">
        <NavMenuLink text="Contact us" where="/contact" />
      </NavMenuList>

      <NavMenuList styles="">
        <NavMenuLink text="About us" where="/about" />
      </NavMenuList>
    </ul>
  );
}

export default NavMenu;
