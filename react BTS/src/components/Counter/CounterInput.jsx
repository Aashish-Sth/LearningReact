import { useState } from "react";

export default function CounterInput({ setCounter }) {
  const [enteredNumber, setEnteredNumber] = useState(0);
  function handleChange(event) {
    setEnteredNumber(+event.target.value);
  }
  return (
    <section id="configure-counter">
      <h2>Set Counter</h2>
      <input type="number" onChange={handleChange} value={enteredNumber} />
      <button onClick={() => setCounter(enteredNumber)}>Set</button>
    </section>
  );
}
