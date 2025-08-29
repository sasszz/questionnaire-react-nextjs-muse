"use client";

import NavBar from "@/components/NavBar/NavBar";
import { ProgressGrid } from "@/components/ProgressGrid/ProgressGrid";
import { useEffect, useState } from "react";
import questionsData from "@/data/questions.json";
import { Question } from "@/components/Question/Question";

const options = [
  "Strongly Agree",
  "Agree",
  "Neutral",
  "Disagree",
  "Strongly Disagree",
];

type Status = "completed" | "in-progress" | "not-done";

export default function Questionnaire() {
  const questions = questionsData.items;

  const [showProgress, setShowProgress] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [responses, setResponses] = useState(Array(questions.length).fill(""));
  const [statuses, setStatuses] = useState<Status[]>(
    Array(questions.length).fill("not-done")
  );

  const handleSelectQuestion = (index: number) => {
    setCurrentIndex(index);
  };

  const handleSelect = (option: string) => {
    const newResponses = [...responses];
    newResponses[currentIndex] = option;
    setResponses(newResponses);
    if (window.innerWidth >= 768) {
      handleNext();
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  useEffect(() => {
    const updatedStatuses: Status[] = questions.map((_, index) => {
      if (responses[index]) return "completed";
      if (index === currentIndex) return "in-progress";
      return "not-done";
    });
    setStatuses(updatedStatuses);
  }, [responses, currentIndex]);

  const isNextDisabled = responses[currentIndex] === "";

  return (
    <div className="flex flex-col items-center justify-start h-screen md:justify-start">
      <Question
        index={currentIndex}
        total={questions.length}
        question={questions[currentIndex]}
        options={options}
        selected={responses[currentIndex]}
        onSelect={handleSelect}
      />

      <div
        className={`fixed bottom-0 md:left-0 h-full w-full md:w-fit z-40 transition-transform duration-300 ease-in-out ${
          showProgress ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <ProgressGrid
          currentIndex={currentIndex}
          statuses={statuses}
          onSelectQuestion={handleSelectQuestion}
          onClose={() => setShowProgress(false)}
        />
      </div>

      <NavBar
        onProgressClick={() => setShowProgress((prev) => !prev)}
        isProgressVisible={showProgress}
        onNextClick={handleNext}
        disableNext={isNextDisabled}
      />
    </div>
  );
}
