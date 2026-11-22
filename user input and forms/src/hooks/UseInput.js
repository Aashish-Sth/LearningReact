import { useState } from "react";

export default function UseInput(defaultValue, validationFunction) {
  const [enterdValues, setEnteredValues] = useState(defaultValue);

  const [focus, setFocus] = useState(false);

  const isvalid = validationFunction(enterdValues);

  function handleEnteredValues(event) {
    setEnteredValues(event.target.value);
    setFocus(false);
  }

  function inputBlur() {
    setFocus(true);
  }

  return {
    value: enterdValues,
    updateValue: handleEnteredValues,
    setFocus: setFocus,
    error: !isvalid && focus,
  };
}
