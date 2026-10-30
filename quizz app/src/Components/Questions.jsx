import Answers from "./Answers";
import QuizTimer from "./QuizTimer";

export default function Questions({
  question,
  skip,
  answers,
  selectedAnswer,
  answerStatus,
  handleSelectedAnswer,
}) {
  return (
    <div id="question">
      <QuizTimer TIMER={5000} skip={skip}></QuizTimer>
      <h2>{question}</h2>
      <Answers
        answers={answers}
        selectedAnswer={selectedAnswer}
        answerStatus={answerStatus}
        handleSelectedAnswer={handleSelectedAnswer}
      ></Answers>
    </div>
  );
}
