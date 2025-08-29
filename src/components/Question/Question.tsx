"use client";

import React from "react";

export type Question = {
  id: string;
  text: string;
  category: string;
  polarity: boolean;
};

export const Question = ({
  question,
  options,
  selected,
  onSelect,
  index,
  total,
}: {
  question: Question;
  options: string[];
  selected: string;
  onSelect: (option: string) => void;
  index: number;
  total: number;
}) => {
  return (
    <div className="flex items-center justify-center w-screen md:w-[500px] mt-4">
      <div className="flex flex-col items-center justify-center text-center gap-8 w-full mx-4 rounded-xl p-4 bg-muse-lavender">
        <p className="text-lg font-lato">
          Question {index + 1} of {total}
        </p>
        <div className="flex items-center h-16 md:h-40">
          <p className="md:text-xl text-md font-lato font-bold">
            {question.text}
          </p>
        </div>
        <div className="flex flex-col justify-start w-full gap-4 px-4">
          {options.map((option) => (
            <button
              key={option}
              onClick={() => onSelect(option)}
              aria-pressed={selected === option}
              className={`w-full text-left md:text-xl text-md hover:cursor-pointer font-lato p-3 md:p-4 rounded-xl transition-colors duration-100 active:bg-muse-mauve ${
                selected === option
                  ? "bg-muse-mauve text-white"
                  : "bg-white hover:bg-muse-cream"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
