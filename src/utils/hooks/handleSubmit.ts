function getUserData(target: React.SubmitEvent, numberOfInputs: number) {
  // User data
  const userData = {};
  for (let inputIndex = 0; inputIndex < numberOfInputs; inputIndex++) {
    const input = target[inputIndex];
    const inputValue = input.value;

    switch (input.id) {
      case "image":
        userData[input.name] = {
          data: inputValue,
          currentData: input.currentValue,
          message: inputValue ? "" : `${input.name} cannot be empty`,
        };

        break;
      case "checkbox":
        userData["isChecked"] = {
          data: input.checked,
          message: input.checked ? "" : "Please agree before submiting.",
        };
        break;
      case "email":
        if (!inputValue.includes("@gmail.com")) {
          userData[input.name] = {
            data: inputValue,
            message: `Provide a valid ${input.name} address.`,
          };
        } else {
          userData[input.name] = {
            data: inputValue,
            message: inputValue ? "" : ` ${input.name} cannot be empty`,
          };
        }
        break;
      default:
        userData[input.name] = {
          data: inputValue,
          message: inputValue ? "" : ` ${input.name} cannot be empty`,
        };
        break;
    }
  }
  return userData;
}

function clearInputsData(
  target: React.SubmitEvent,
  numberOfInputs: number,
): boolean {
  let inputsCleared: boolean = false;
  for (let inputIndex = 0; inputIndex < numberOfInputs; inputIndex++) {
    const input = target[inputIndex];
    switch (input.id) {
      case "checkbox":
        input.checked = false;
        inputsCleared = true;
        break;
      case "image":
        input.value = "";
        input.dispatchEvent(new Event("change", { bubbles: true }));
        inputsCleared = true;
        break;
      default:
        input.value = "";
        inputsCleared = true;
        break;
    }
  }
  return inputsCleared;
}
export { getUserData, clearInputsData };
