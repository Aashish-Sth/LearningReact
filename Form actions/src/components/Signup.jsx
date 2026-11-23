import { useActionState } from "react";
import {
  hasMinLength,
  isEmail,
  isEqualToOtherValue,
  isNotEmpty,
} from "../util/validation";

export default function Signup() {
  function signUpAction(prevState, formData) {
    const values = Object.fromEntries(formData.entries());
    const acquisition = formData.getAll("acquisition");
    values.acquisition = acquisition;
    const errors = [];
    if (!isEmail(values.email) && !isNotEmpty(values.email)) {
      errors.push("Please enter a valid email");
    }

    if (!hasMinLength(values.password, 6) && isNotEmpty(values.password)) {
      errors.push("The pasword should contain atleast 6 characters");
    }

    if (!isEqualToOtherValue(values.password, values["confirm-password"])) {
      errors.push("Entered passwords do not match.");
    }

    if (!isNotEmpty(values["first-name"]) || !isNotEmpty(values["last-name"])) {
      errors.push("Please enter both your first and last name");
    }

    if (!isNotEmpty(values.role)) {
      errors.push("Please select a role");
    }

    if (!values.terms) {
      errors.push("Please agree to the terms and condition.");
    }

    if (values.acquisition.length === 0) {
      errors.push("Please select atleast one acquisition channel");
    }

    if (errors.length > 0) {
      return {
        errors,
        enteredValues: {
          email: values.email,
          password: values.password,
          confirmPassword: values["confirm-password"],
          firstName: values["first-name"],
          lastName: values["last-name"],
          role: values.role,
          acquisitions: values.acquisition,
          terms: values.terms,
        },
      };
    }
    return {
      errors: null,
    };
  }
  const [formValues, actionFunction] = useActionState(signUpAction, {
    errors: null,
  });
  console.log(formValues);
  return (
    <form action={actionFunction}>
      <h2>Welcome on board!</h2>
      <p>We just need a little bit of data from you to get you started 🚀</p>

      <div className="control">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          name="email"
          defaultValue={formValues.enteredValues?.email}
        />
      </div>

      <div className="control-row">
        <div className="control">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            defaultValue={formValues.enteredValues?.password}
          />
        </div>

        <div className="control">
          <label htmlFor="confirm-password">Confirm Password</label>
          <input
            id="confirm-password"
            type="password"
            name="confirm-password"
            defaultValue={formValues.enteredValues?.confirmPassword}
          />
        </div>
      </div>

      <hr />

      <div className="control-row">
        <div className="control">
          <label htmlFor="first-name">First Name</label>
          <input
            type="text"
            id="first-name"
            name="first-name"
            defaultValue={formValues.enteredValues?.firstName}
          />
        </div>

        <div className="control">
          <label htmlFor="last-name">Last Name</label>
          <input
            type="text"
            id="last-name"
            name="last-name"
            defaultValue={formValues.enteredValues?.lastName}
          />
        </div>
      </div>

      <div className="control">
        <label htmlFor="phone">What best describes your role?</label>
        <select
          id="role"
          name="role"
          defaultValue={formValues.enteredValues?.role}
        >
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
          <option value="employee">Employee</option>
          <option value="founder">Founder</option>
          <option value="other">Other</option>
        </select>
      </div>

      <fieldset>
        <legend>How did you find us?</legend>
        <div className="control">
          <input
            type="checkbox"
            id="google"
            name="acquisition"
            value="google"
            defaultChecked={formValues.enteredValues?.acquisitions?.includes(
              "google",
            )}
          />
          <label htmlFor="google">Google</label>
        </div>

        <div className="control">
          <input
            type="checkbox"
            id="friend"
            name="acquisition"
            value="friend"
            defaultChecked={formValues.enteredValues?.acquisitions?.includes(
              "friend",
            )}
          />
          <label htmlFor="friend">Referred by friend</label>
        </div>

        <div className="control">
          <input
            type="checkbox"
            id="other"
            name="acquisition"
            value="other"
            defaultChecked={formValues.enteredValues?.acquisitions?.includes(
              "other",
            )}
          />
          <label htmlFor="other">Other</label>
        </div>
      </fieldset>

      <div className="control">
        <label htmlFor="terms-and-conditions">
          <input
            type="checkbox"
            id="terms-and-conditions"
            name="terms"
            defaultChecked={formValues.enteredValues?.terms}
          />
          I agree to the terms and conditions
        </label>
      </div>

      <p className="form-actions">
        <button type="reset" className="button button-flat">
          Reset
        </button>
        <button className="button">Sign up</button>
      </p>
      {formValues.errors && (
        <ul className="error">
          {formValues.errors.map((error) => {
            return <li key={error}>{error}</li>;
          })}
        </ul>
      )}
    </form>
  );
}
