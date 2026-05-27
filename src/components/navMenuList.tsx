import { useContext } from "react";
import { NavContext } from "../utils/context/navBar";
function NavMenuList({
  children,
  styles,
}: {
  children: React.ReactNode;
  styles: string;
}) {
  const { toggleNavBar } = useContext(NavContext);
  return (
    <li
      onClick={() => toggleNavBar()}
      className={`max-lg:ms-10 lg:mx-2 mt-3 max-md:hover:bg-accent/10 ${styles}`}
    >
      {children}
    </li>
  );
}

export default NavMenuList;
