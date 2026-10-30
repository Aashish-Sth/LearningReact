import { useEffect, useState } from "react";

export default function QuizTimer({ skip, TIMER }) {
  const [timeLeft, setTimeLeft] = useState(TIMER);

  useEffect(() => {
    console.log("new timeout");
    const timeOut = setTimeout(() => {
      skip();
      console.log("timeout executed");
    }, TIMER);

    return () => {
      clearTimeout(timeOut);
    };
  }, [TIMER, skip]);

  useEffect(() => {
    console.log("new interval");
    const interval = setInterval(() => {
      console.log("interval running");
      setTimeLeft((prev) => prev - 10);
    }, 10);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return <progress id="question-time" max={TIMER} value={timeLeft}></progress>;
}
