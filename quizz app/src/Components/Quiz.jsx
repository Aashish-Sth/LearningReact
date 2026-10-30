import { useCallback, useState } from "react";
import quizCompleteImage from "../assets/quiz-complete.png";
import questions from "../questions";
import QuizTimer from "./QuizTimer";

export default function Quiz() {
  const [userAnswers, setUserAnswers] = useState([]);

  const activeQusetionIndex = userAnswers.length;
  const shuffeledAnswers = [...questions[activeQusetionIndex].answers];
  shuffeledAnswers.sort(() => Math.random() - 0.5);
  const quizComplete = activeQusetionIndex + 1 === questions.length;

  if (quizComplete) {
    return (
      <div id="summary">
        <img src={quizCompleteImage} alt="" />
        <h2>Quiz Complete!!!</h2>
      </div>
    );
  }
  const skipQuestion = useCallback(function skipQuestion() {
    setUserAnswers((prevAnswerList) => [...prevAnswerList, ""]);
  }, []);

  const handleSelectedAnswer = useCallback(function handleSelectedAnswer(
    selectedAnswerIndex,
  ) {
    setUserAnswers((prevAnswerList) => [
      ...prevAnswerList,
      questions[activeQusetionIndex].answers[selectedAnswerIndex],
    ]);
  }, []);
  console.log(userAnswers); //checks if the answers state is updating or not

  return (
    <div id="quiz">
      <div id="question">
        {" "}
        <QuizTimer TIMER={5000} skip={skipQuestion}></QuizTimer>
        <h2>{questions[activeQusetionIndex].text}</h2>
        <ul id="answers">
          {shuffeledAnswers.map((answer, index) => (
            <li key={answer} className="answer">
              <button onClick={() => handleSelectedAnswer(index)}>
                {answer}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
