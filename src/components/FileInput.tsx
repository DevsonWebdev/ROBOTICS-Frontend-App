import { BiUser } from "react-icons/bi";
import CircleImg from "./circleImg";
import { useState } from "react";
import { toast } from "react-toastify";
function FileInput({
  errorMessage,
  inputType,
  kind,
  label,
  holderText,
  styles,
  labelStyles,
}: {
  errorMessage: string | boolean;
  inputType: string;
  kind: string;
  label: string;
  labelStyles: string;
  holderText: string;
  styles: string;
}) {
  const [isIMageLoaded, setIsImageLoaded] = useState<boolean>(false);
  const [imgInfor, setImgInfor] = useState({ imgSrc: "", name: "" });

  const readImg = (event) => {
    //
    if (event.target.value === "") {
      
      return setImgInfor({ imgSrc: "", name: "" });
    }
    
    //
    const file = event.target.files[0];
    const reader = new FileReader();
    const MAXIMUM_MB_SIZE = 5 * 1024 * 1024;
    //
    if (!file.type.startsWith("image/"))
      return toast.warn("Only image uploads are allowed");
    if (file.size > MAXIMUM_MB_SIZE)
      return toast.warn("Image should not be greater than 5mbs");
    //
    reader.onload = () => {
      setImgInfor({
        imgSrc: reader.result,
        name: file.name,
      });
      event.target.currentValue = reader.result;
      setIsImageLoaded(true);
    };
    //
    reader.readAsDataURL(file);
  };
  return (
    <div className="mb-2 flex flex-col justify-center items-center  relative w-full">
      <label
        htmlFor={kind}
        className={`font-semibold text-center ${labelStyles}`}
      >
        {label}
      </label>
      <div
        className={`relative size-20 md:size-40 z-50  rounded-full ${isIMageLoaded && imgInfor.imgSrc ? " border-none border-accent bg-transparent" : " border-2 border-accent bg-secondary"} `}
      >
        <input
          title={`${imgInfor.imgSrc?"Change":"Choose"} your  ${kind}`}
          onChange={(event) => readImg(event)}
          type={inputType}
          id={kind}
          name={kind}
          placeholder={holderText}
          className={`w-full h-full absolute top-[50%] left-[50%]  [transform:translate(-50%,-50%)]  opacity-0 cursor-pointer z-20 bg-secondary text-primary py-1 px-3 rounded-3xl focus:outline-accent ${errorMessage ? " border-2 border-red-600" : "border-2 border-reen-600"} ${styles} `}
        />

        {isIMageLoaded && imgInfor.imgSrc ? (
          <CircleImg
            src={imgInfor.imgSrc}
            alt={imgInfor.name}
            styles={`size-20 md:size-40 absolute object-cover object-top top-[50%] left-[50%] [transform:translate(-50%,-50%)] z-10 cursor-pointer hover:scale-0 ${isIMageLoaded ? " border-2 border-accent bg-secondary" : ""}`}
          />
        ) : (
          <BiUser
            size={50}
            className=" text-primary absolute top-[50%] left-[50%] [transform:translate(-50%,-50%)] z-10 cursor-pointer"
          />
        )}
      </div>
      {errorMessage && <p className="text-red-600">{errorMessage}</p>}
    </div>
  );
}

export default FileInput;
