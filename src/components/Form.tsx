type FormProps = {
  handleSubmitData: (inputsData: object) => boolean;
  styles: string;
  inputDataNumber: number;
  children: React.ReactNode;
};
import { getUserData, clearInputsData } from "../utils/hooks/handleSubmit";
function Form(props: FormProps) {
  const { children, styles, inputDataNumber, handleSubmitData } = props;
  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    const isValidated: boolean = handleSubmitData({
      ...getUserData(e.target, inputDataNumber),
    });

    if (isValidated) clearInputsData(e.target, inputDataNumber);
  };
  return (
    <form onSubmit={(event) => handleSubmit(event)} className={`p-3 ${styles}`}>
      {children}
    </form>
  );
}

export default Form;
