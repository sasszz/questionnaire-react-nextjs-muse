"use client";

import { useState } from "react";
import questionsData from "../../data/questions.json";

const options = [
  "Strongly Disagree",
  "Disagree",
  "Neutral",
  "Agree",
  "Strongly Agree",
];

export const LikertSurvey = () => {
  const [responses, setResponses] = useState<{ [key: string]: string }>({});

  const handleChange = (id: string, value: string) => {
    setResponses((prev) => ({ ...prev, [id]: value }));
  };

  return (
    <div className="flex flex-row gap-12 justify-center">
      <div className="flex flex-col gap-12 items-center justify-center">
        {questionsData.items.map((item) => (
          <LikertQuestion
            key={item.id}
            question={item.text}
            questionId={item.id}
            selectedValue={responses[item.id] || ""}
            onChange={handleChange}
          />
        ))}
      </div>
      <pre className="mt-4 p-2 border rounded bg-gray-100 h-fit w-[300px]">
        {JSON.stringify(responses, null, 2)}
      </pre>
    </div>
  );
};

const LikertQuestion = ({
  question,
  questionId,
  selectedValue,
  onChange,
}: {
  question: string;
  questionId: string;
  selectedValue: string;
  onChange: (id: string, value: string) => void;
}) => {
  return (
    <div className="flex flex-col items-center gap-2">
      <p className="font-semibold">{question}</p>
      <div className="grid grid-cols-5 gap-4">
        {options.map((option) => (
          <div key={option} className="flex flex-col items-center">
            <input
              type="radio"
              id={`${questionId}-${option}`}
              name={questionId}
              value={option}
              checked={selectedValue === option}
              onChange={(e) => onChange(questionId, e.target.value)}
            />
            <label htmlFor={`${questionId}-${option}`} className="text-sm">
              {option}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LikertSurvey;
