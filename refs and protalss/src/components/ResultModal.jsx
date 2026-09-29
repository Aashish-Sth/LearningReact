import { useImperativeHandle, useRef } from "react";
import { createPortal } from "react-dom";
export default function ResultModal({ ref, tragetTime, timeRemaining, reset }) {
  const dialog = useRef();
  useImperativeHandle(ref, () => {
    return {
      open() {
        dialog.current.showModal();
      },
    };
  });

  const userWon = timeRemaining > 0;
  const remainingTime = (timeRemaining / 1000).toFixed(2);
  const score = Math.round((1 - timeRemaining / (tragetTime * 1000)) * 100);
  return createPortal(
    <dialog ref={dialog} className="result-modal">
      {!userWon && <h2>You lost</h2>}
      {userWon && <h2> Your score is: {score}</h2>}
      <p>
        The target time was <strong>{tragetTime} seconds.</strong>
      </p>
      <p>
        You sucessfully stopped the timer with{" "}
        <strong>{remainingTime} seconds left.</strong>
      </p>
      <form action="dialog">
        <button onClick={reset}>Close</button>
      </form>
    </dialog>,
    document.getElementById("modal"),
  );
}
