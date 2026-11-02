import { useState } from "react";

import Counter from "./components/Counter/Counter.jsx";
import CounterInput from "./components/Counter/CounterInput.jsx";
import Header from "./components/Header.jsx";
import { log } from "./log.js";

function App() {
  log("<App /> rendered");

  const [chosenCount, setChosenCount] = useState(0);

  function handleSetClick(number) {
    setChosenCount(number);
  }

  return (
    <>
      <Header />
      <CounterInput setCounter={handleSetClick}></CounterInput>
      <main>
        <Counter key={chosenCount} initialCount={chosenCount} />
      </main>
    </>
  );
}

export default App;
