import { useEffect, useState } from "react";

const TIMER = 3000;
export default function ProgressBar() {
  const [timeLeft, setTimeLeft] = useState(TIMER);
  useEffect(() => {
    const interval = setInterval(() => {
      console.log("deduct");
      setTimeLeft((prev) => prev - 10);
    }, 10);
    return () => {
      clearInterval(interval);
    };
  }, []);
  return <progress value={timeLeft} max={TIMER}></progress>;
}
