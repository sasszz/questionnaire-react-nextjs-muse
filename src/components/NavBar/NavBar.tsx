type NavBarProps = {
  onProgressClick: () => void;
  isProgressVisible: boolean;
  onNextClick: () => void;
  disableNext?: boolean;
};

const NavBar = ({
  onProgressClick,
  isProgressVisible,
  onNextClick,
  disableNext,
}: NavBarProps) => {
  return (
    <div className="fixed flex bottom-0 left-0 bg-muse-rose p-4 z-50 justify-between w-screen">
      <button
        className="md:text-xl text-md font-lato w-42 p-3 md:p-4 hover:cursor-pointer hover:bg-muse-cream rounded-xl transition-colors duration-100 bg-white"
        onClick={onProgressClick}
      >
        {isProgressVisible ? "Hide Progress" : "Show Progress"}
      </button>
      <button
        className={`md:text-xl text-md font-lato p-3 md:p-4 rounded-xl transition-colors duration-100 md:hidden ${
          disableNext
            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
            : "bg-white"
        }`}
        onClick={onNextClick}
        disabled={disableNext}
      >
        Next
      </button>
    </div>
  );
};

export default NavBar;
