import { useCallback, useState } from "react";
import quizCompleteImage from "../assets/quiz-complete.png";
import questions from "../questions";
import Questions from "./Questions";

export default function Quiz() {
  const [userAnswers, setUserAnswers] = useState([]);

  const activeQusetionIndex = userAnswers.length;

  const quizComplete = activeQusetionIndex + 1 === questions.length;

  const skipQuestion = useCallback(function skipQuestion() {
    setUserAnswers((prevAnswerList) => [...prevAnswerList, ""]);
  }, []);

  const handleSelectedAnswer = useCallback(function handleSelectedAnswer(
    selectedAnswer,
  ) {
    setUserAnswers((prevAnswerList) => [...prevAnswerList, selectedAnswer]);
  }, []);

  if (quizComplete) {
    return (
      <div id="summary">
        <img src={quizCompleteImage} alt="" />
        <h2>Quiz Complete!!!</h2>
      </div>
    );
  }
  return (
    <div id="quiz">
      <Questions
        key={activeQusetionIndex}
        index={activeQusetionIndex}
        skip={skipQuestion}
        handleSelectedAnswer={handleSelectedAnswer}
      ></Questions>
    </div>
  );
}
