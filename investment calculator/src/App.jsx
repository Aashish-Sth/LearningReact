import { useState } from "react";
import Calculator from "./Components/Calculator";
import Table from "./Components/Table";
import { calculateInvestmentResults } from "./util/investment";
let initialState = {
  initialInvestment: "",
  annualInvestment: "",
  expectedReturn: "",
  duration: "",
};
function App() {
  const [appState, setAppState] = useState(initialState);
  let [anualData, setAnualData] = useState([]);

  function updateAnualData(state) {
    let unSatData = calculateInvestmentResults(state);
    let satData = [];
    for (let [index, e] of unSatData.entries()) {
      satData.push({
        ...e,
        totalIntrest:
          index != 0
            ? satData[index - 1].totalIntrest + e.interest
            : e.interest,
        investedCapital: e.valueEndOfYear - e.interest,
      });
    }
    setAnualData(satData);
    console.log(anualData);
  }

  function updateAppState(prop, value) {
    setAppState((prevState) => {
      const newState = {
        ...prevState,
        [prop]: +value,
      };
      if (
        newState.initialInvestment &&
        newState.annualInvestment &&
        newState.expectedReturn &&
        newState.duration
      ) {
        updateAnualData(newState);
      }
      return newState;
    });
  }
  return (
    <div>
      <Calculator updateState={updateAppState} state={appState}></Calculator>;
      <Table anualData={anualData}></Table>
    </div>
  );
}

export default App;
