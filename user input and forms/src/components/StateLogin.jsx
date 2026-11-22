import { useState } from "react";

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

  const isEmailValid =
    enterdValues.email !== "" && !enterdValues.email.includes("@");

  function handleEnteredValues(identifier, event) {
    setEnteredValues((prevValues) => ({
      ...prevValues,
      [identifier]: event.target.value,
    }));
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      <div className="control-row">
        <div className="control no-margin">
          <label htmlFor="email">Email</label>
          <input
            value={enterdValues.email}
            onChange={(event) => handleEnteredValues("email", event)}
            id="email"
            type="email"
            name="email"
          />
          <div className="control-error">
            {isEmailValid && <p>Please enter a valid email.</p>}
          </div>
        </div>

        <div className="control no-margin">
          <label htmlFor="password">Password</label>
          <input
            value={enterdValues.password}
            onChange={(event) => handleEnteredValues("password", event)}
            id="password"
            type="password"
            name="password"
          />
        </div>
      </div>

      <p className="form-actions">
        <button className="button button-flat">Reset</button>
        <button className="button">Login</button>
      </p>
    </form>
  );
}
