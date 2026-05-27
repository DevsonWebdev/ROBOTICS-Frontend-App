import SmText from "./smText";
import Flex from "../layout/flex";

type CheckBoxProps = {
  errorMessage: string | boolean;
  kind: string;
  label: string;
  styles: string;
  textStyles: string;
};

function CheckBoxInput(props: CheckBoxProps) {
  const { errorMessage, kind, label, styles, textStyles } = props;


  return (
    <div className="mb-2">
      <Flex
        justStyle="justify-start"
        itemsStyle="items-center"
        others="max-lg:flex-row"
      >
        <input
          type="checkbox"
          id={kind}
          name={kind}
          className={` me-3 cursor-pointer py-2 px-4   ${styles} ${errorMessage ? "outline-2 outline-red-600" : "outline-2 outline-green-600"}`}
        />

        <SmText text={label} styles={textStyles} />
      </Flex>
      {errorMessage && <p className="text-red-600">{errorMessage}</p>}
    </div>
  );
}

export default CheckBoxInput;
