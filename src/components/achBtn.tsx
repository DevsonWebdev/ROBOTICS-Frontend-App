type AchievementBtnpROPS = {
  text: string;
  icon: string;
  styles: string;
  currentAch: string;
  handleClick: (inputValue: string) => void;
};
const AchBtn = (props: AchievementBtnpROPS) => {
  const { text, icon, styles, handleClick, currentAch } = props;

  return (
    <button
      onClick={() => handleClick(text)}
      type="button"
      className={` ${currentAch === text ? "bg-accent" : "bg-accent/80"} text-center hover:bg-accent/95 text-white font-bold py-2 px-4 rounded-md ${styles}`}
    >
      {icon && <span className="me-2"> {icon} </span>}
      <span> {text}</span>
    </button>
  );
};

export default AchBtn;
