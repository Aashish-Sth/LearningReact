import UseInput from "../hooks/UseInput";
import { hasMinLength, isEmail, isNotEmpty } from "../util/validation";
import Input from "./Input";

export default function StateLogin() {
  function handleSubmit(event) {
    event.preventDefault();
    console.log("user email:" + enterdValues.email);
    console.log("user password: " + enterdValues.password);
  }

  const {
    value: emailValue,
    updateValue: updateEmailValue,
    setFocus: setEmailFocus,
    error: emailError,
  } = UseInput("", (value) => isEmail(value) && isNotEmpty(value));

  const {
    value: passwordValue,
    updateValue: updatePasswordValue,
    setFocus: setPasswordFocus,
    error: passwordError,
  } = UseInput("", (value) => hasMinLength(value, 6));

  const isEmailValid = focus.email && !enterdValues.email.includes("@");
  const isPasswordValid = focus.password && !enterdValues.password < 6;

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      <div className="control-row">
        <Input
          lable={"Email"}
          id={"email"}
          name={"email"}
          value={emailValue}
          onChange={updateEmailValue}
          onBlur={setEmailFocus}
          error={emailError && "Entered email is not valid"}
        ></Input>

        <Input
          lable={"Password"}
          id={"password"}
          name={"password"}
          value={passwordValue}
          type="password"
          onChange={updatePasswordValue}
          onBlur={setPasswordFocus}
          error={passwordError && "Entered password is not valid"}
        ></Input>
      </div>

      <p className="form-actions">
        <button className="button button-flat">Reset</button>
        <button className="button">Login</button>
      </p>
    </form>
  );
}
