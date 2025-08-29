import React from "react";

type Status = "completed" | "in-progress" | "not-done";
type ProgressGridProps = {
  statuses: Status[];
  onSelectQuestion: (index: number) => void;
  onClose?: () => void;
  currentIndex: number;
};

export const ProgressGrid = ({
  statuses,
  onSelectQuestion,
  onClose,
  currentIndex,
}: ProgressGridProps) => {
  const getStyles = (status: Status) => {
    switch (status) {
      case "completed":
        return "bg-muse-mauve text-white";
      case "in-progress":
        return "bg-muse-lavender";
      case "not-done":
        return "border-2 border-black text-black";
    }
  };

  return (
    <div className="p-8 bg-muse-cream h-screen mt-2 pb-32 mx-2 rounded-xl border-2 border-black overflow-y-scroll">
      <p className="md:text-xl text-md font-lato mb-4">Progress Grid</p>
      <div className="grid grid-cols-4 gap-4">
        {statuses.map((status, index) => (
          <button
            key={index}
            onClick={() => {
              onSelectQuestion(index);
              if (window.innerWidth < 768) {
                onClose?.();
              }
            }}
            className={`flex items-center justify-center w-16 h-16 rounded-xl font-lato font-bold text-xl hover:cursor-pointer hover:bg-white hover:text-black hover:border-black hover:border-2 transition-colors duration-100
              ${getStyles(status)}
              ${index === currentIndex ? "border-2 border-black" : ""}`}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
};
