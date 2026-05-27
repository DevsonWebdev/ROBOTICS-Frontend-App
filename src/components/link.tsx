import { Link as RouterLink } from "react-router-dom";
import Flex from "../layout/flex";
function LinkBtn({
  icon,
  text,
  isBtn,
  where,
  styles,
}: {
  text: string;
  isBtn: boolean;
  where: string;
  styles: string;
  icon: React.ReactNode;
}) {
  return (
    <RouterLink
      to={where}
      className={` ${isBtn ? `text-md bg-accent text-white py-2 px-4 rounded-md mx-2 ${styles}` : `text-sm text-accent hover:underline ${styles}`}`}
    >
      <Flex
        justStyle="justify-center"
        itemsStyle="items-center"
        others="max-lg:flex-row "
      >
        <span>{text}</span>
        {icon}
      </Flex>
    </RouterLink>
  );
}

export default LinkBtn;
