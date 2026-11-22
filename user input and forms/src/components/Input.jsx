import { useState } from "react";

export default function Input({ id, lable, name, error, ...props }) {
  const [value, setValue] = useState("");
  return (
    <div className="control no-margin">
      <label htmlFor="email">{lable}</label>
      <input id={id} type="email" name={name} {...props} />
      <div className="control-error">{error && <p>{error}</p>}</div>
    </div>
  );
}
