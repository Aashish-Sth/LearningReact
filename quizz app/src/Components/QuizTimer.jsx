import { useEffect, useState } from "react";

export default function QuizTimer({ skip, TIMER }) {
  const [timeLeft, setTimeLeft] = useState(TIMER);

  useEffect(() => {
    console.log("timeout");
    const timeOut = setTimeout(() => {
      skip();
    }, TIMER);

    return () => {
      clearTimeout(timeOut);
    };
  }, [TIMER, skip]);

  useEffect(() => {
    console.log("interval");
    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 10);
    }, 10);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return <progress id="question-time" max={TIMER} value={timeLeft}></progress>;
}
