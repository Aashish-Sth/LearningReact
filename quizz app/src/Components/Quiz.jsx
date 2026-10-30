import { useCallback, useState } from "react";
import quizCompleteImage from "../assets/quiz-complete.png";
import questions from "../questions";
import Questions from "./Questions";

export default function Quiz() {
  const [answerStatus, setAnswerStatus] = useState("");
  const [userAnswers, setUserAnswers] = useState([]);

  const activeQusetionIndex =
    answerStatus === "" ? userAnswers.length : userAnswers.length - 1;

  const quizComplete = activeQusetionIndex + 1 === questions.length;

  const skipQuestion = useCallback(function skipQuestion() {
    setUserAnswers((prevAnswerList) => [...prevAnswerList, ""]);
  }, []);

  const handleSelectedAnswer = useCallback(
    function handleSelectedAnswer(selectedAnswer) {
      setAnswerStatus("answered");

      setTimeout(() => {
        if (selectedAnswer === questions[activeQusetionIndex].answers[0]) {
          setAnswerStatus("correct");
        } else {
          setAnswerStatus("wrong");
        }

        setTimeout(() => {
          setAnswerStatus("");
        }, 2000);
      }, 1000);
      setUserAnswers((prevAnswerList) => [...prevAnswerList, selectedAnswer]);
    },
    [activeQusetionIndex],
  );
  console.log(userAnswers); //checks if the answers state is updating or not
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
        question={questions[activeQusetionIndex].text}
        skip={skipQuestion}
        answers={[...questions[activeQusetionIndex].answers]}
        selectedAnswer={userAnswers[userAnswers.length - 1]}
        answerStatus={answerStatus}
        handleSelectedAnswer={handleSelectedAnswer}
      ></Questions>
    </div>
  );
}
