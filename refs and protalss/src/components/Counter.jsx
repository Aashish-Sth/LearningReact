import { useRef, useState } from "react";
import ResultModal from "./ResultModal";

export default function Counter({ title, challengeTime }) {
  const [timeRemaining, setTimeRemaining] = useState(challengeTime * 1000);

  let timer = useRef();
  let modal = useRef();

  const isTimerRunning =
    timeRemaining > 0 && timeRemaining < challengeTime * 1000;

  if (timeRemaining <= 0) {
    modal.current.open();
    clearInterval(timer.current);
  }

  function handleReset() {
    clearInterval(timer.current);
    setTimeRemaining(challengeTime * 1000);
  }

  function handleStart() {
    timer.current = setInterval(() => {
      setTimeRemaining((prevTime) => prevTime - 10);
    }, 10);
    console.log(timeRemaining);
    console.log(isTimerRunning);
  }

  function handleStop() {
    modal.current.open();
    clearInterval(timer.current);
  }
  return (
    <>
      <ResultModal
        ref={modal}
        tragetTime={challengeTime}
        timeRemaining={timeRemaining}
        reset={handleReset}
      ></ResultModal>

      <section className="challenge">
        <h2>{title}</h2>
        <p className="challenge-time">
          {challengeTime} second{challengeTime > 1 ? "s" : ""}
        </p>
        <p>
          <button onClick={isTimerRunning ? handleStop : handleStart}>
            {!isTimerRunning ? "Start Timer" : "Stop Timer"}
          </button>
        </p>
        <p className={!isTimerRunning ? "active" : undefined}>
          {isTimerRunning ? "Timer running" : "Timer inactive"}
        </p>
      </section>
    </>
  );
}
