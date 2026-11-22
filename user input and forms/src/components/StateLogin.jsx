import { useState } from "react";
import Input from "./Input";

export default function StateLogin() {
  function handleSubmit(event) {
    event.preventDefault();
    console.log("user email:" + enterdValues.email);
    console.log("user password: " + enterdValues.password);
  }
  const [enterdValues, setEnteredValues] = useState({
    email: "",
    password: "",
  });

  const [focus, setFocus] = useState({
    email: false,
    password: false,
  });

  function inputBlur(identifier, value) {
    setFocus((prevValue) => ({
      ...prevValue,
      [identifier]: value,
    }));
  }
  console;

  const isEmailValid = focus.email && !enterdValues.email.includes("@");
  const isPasswordValid = focus.password && !enterdValues.password < 6;

  function handleEnteredValues(identifier, event) {
    setEnteredValues((prevValues) => ({
      ...prevValues,
      [identifier]: event.target.value,
    }));
    setFocus(identifier, false);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      <div className="control-row">
        <Input
          lable={"Email"}
          id={"email"}
          name={"email"}
          value={enterdValues.email}
          onChange={(event) => handleEnteredValues("email", event)}
          onBlur={() => inputBlur("email", true)}
          error={isEmailValid && "Entered email is not valid"}
        ></Input>

        <Input
          lable={"Password"}
          id={"password"}
          name={"password"}
          value={enterdValues.password}
          onChange={(event) => handleEnteredValues("password", event)}
          onBlur={() => inputBlur("password", true)}
          error={isPasswordValid && "Entered password is not valid"}
        ></Input>
      </div>

      <p className="form-actions">
        <button className="button button-flat">Reset</button>
        <button className="button">Login</button>
      </p>
    </form>
  );
}
