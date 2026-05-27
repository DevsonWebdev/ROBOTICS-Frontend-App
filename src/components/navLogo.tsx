import Flex from "../layout/flex";
import { Link as RouterLink } from "react-router-dom";
function NavLogo() {
  return (
    <RouterLink className="font-bold font-mono ms-10 lg:ms-20" to="/">
      <Flex
        justStyle="justify-center"
        itemsStyle="items-center"
        others="gap-2 max-lg:flex-row"
      >
        <span className="text-primary text-4xl"> ROB</span>{" "}
        <span className="text-accent text-2xl font-tech">X</span>
      </Flex>
    </RouterLink>
  );
}
export default NavLogo;
