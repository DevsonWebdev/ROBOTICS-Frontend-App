import { NavLink } from "react-router-dom";

function NavMenuLink({ text, where }: { text: string; where: string }) {
  return (
    <NavLink
      to={where}
      className="text-md font-semibold text-white no-underline hover:text-accent transition-colors duration-300 p-1"
    >
      {text}
    </NavLink>
  );
}

export default NavMenuLink;
