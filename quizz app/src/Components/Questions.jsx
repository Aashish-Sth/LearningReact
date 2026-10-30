import { useState } from "react";
import questions from "../questions";
import Answers from "./Answers";
import QuizTimer from "./QuizTimer";

export default function Questions({ index, skip, handleSelectedAnswer }) {
  const [answer, setAnswer] = useState({
    selectedAnswer: "",
    isCorrect: null,
  });

  function reactAnswer(answer) {
    setAnswer({
      answers: answer,
      isCorrect: null,
    });

    setTimeout(() => {
      setAnswer({
        answers: answer,
        isCorrect: questions[index].answers[0] === answer,
      });

      setTimeout(() => {
        handleSelectedAnswer(answer);
      }, 2000);
    }, 1000);
  }
  let answerState = "";
  if (answer.selectedAnswer && answer.isCorrect != null) {
    answerState = answer.isCorrect ? "correct" : "wrong";
  } else if (answer.selectedAnswer) {
    answerState = "answered";
  }

  return (
    <div id="question">
      <QuizTimer TIMER={5000} skip={skip}></QuizTimer>
      <h2>{questions[index].text}</h2>
      <Answers
        answers={[...questions[index].answers]}
        selectedAnswer={answer.selectedAnswer}
        answerStatus={answerState}
        handleSelectedAnswer={handleSelectedAnswer}
      ></Answers>
    </div>
  );
}
