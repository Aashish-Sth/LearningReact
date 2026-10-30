import { useState } from "react";
import questions from "../questions";

export default function Quiz() {
  const [userAnswers, setUserAnswers] = useState([]);

  const activeQusetionIndex = userAnswers.length;
  function handleSelectedAnswer(selectedAnswerIndex) {
    setUserAnswers((prevAnswerList) => [
      ...prevAnswerList,
      questions[activeQusetionIndex].answers[selectedAnswerIndex],
    ]);
  }
  console.log(userAnswers); //checks if the answers state is updating or not

  return (
    <div id="quiz">
      <div id="question">
        <h2>{questions[activeQusetionIndex].text}</h2>
        <ul id="answers">
          {questions[activeQusetionIndex].answers.map((answer, index) => (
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
