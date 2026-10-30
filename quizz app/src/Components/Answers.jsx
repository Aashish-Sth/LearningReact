import { useRef } from "react";

export default function Answers({
  handleSelectedAnswer,
  answers,
  selectedAnswer,
  answerStatus,
}) {
  const shuffeledAnswers = useRef();

  if (!shuffeledAnswers.current) {
    shuffeledAnswers.current = [...answers];
    shuffeledAnswers.current.sort(() => Math.random() - 0.5);
  }
  return (
    <ul id="answers">
      {shuffeledAnswers.current.map((answer, index) => {
        const isSelected = answer === selectedAnswer;
        let cssClass = "";

        if (answerStatus === "answered" && isSelected) {
          cssClass = "selected";
        }

        if (
          (answerStatus === "correct" || answerStatus === "wrong") &&
          isSelected
        ) {
          cssClass = answerStatus;
        }
        return (
          <li key={index} className="answer">
            <button
              className={cssClass}
              disabled={answerStatus != ""}
              onClick={() => handleSelectedAnswer(answer)}
            >
              {answer}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
