import { use, useActionState } from "react";
import { OpinionsContext } from "../store/opinions-context";
import Submit from "./Submit";

export function NewOpinion() {
  const { addOpinion } = use(OpinionsContext);
  async function handleAction(prevState, formData) {
    const userName = formData.get("userName");
    const title = formData.get("title");
    const body = formData.get("body");
    let errors = [];
    if (!userName) {
      errors.push("Please enter a user name.");
    }
    if (title.length < 5) {
      errors.push("A title must be a minimum of 5 characters");
    }

    if (body.length < 10) {
      errors.push("An opinion must contain a minimum of 10 characters.");
    }
    if (body.length > 300) {
      errors.push("Opinions cannot be more than 300 characters");
    }
    if (errors.length > 0) {
      return {
        errors,
        enteredValues: {
          userName: userName,
          title: title,
          description: body,
        },
      };
    }
    await addOpinion({ title, body, userName });
    console.log("submitted");
    return {
      error: "",
    };
  }
  const [state, actionfunction] = useActionState(handleAction, { error: "" });

  return (
    <div id="new-opinion">
      <h2>Share your opinion!</h2>
      <form action={actionfunction}>
        <div className="control-row">
          <p className="control">
            <label htmlFor="userName">Your Name</label>
            <input
              type="text"
              id="userName"
              name="userName"
              defaultValue={state.enteredValues?.userName}
            />
          </p>

          <p className="control">
            <label htmlFor="title">Title</label>
            <input
              type="text"
              id="title"
              name="title"
              defaultValue={state.enteredValues?.title}
            />
          </p>
        </div>

        <p className="control">
          <label htmlFor="body">Your Opinion</label>
          <textarea
            id="body"
            name="body"
            rows={5}
            defaultValue={state.enteredValues?.description}
          ></textarea>
        </p>
        {state.errors && (
          <ul className="errors">
            {state.errors.map((error) => {
              return <li key={error}>{error}</li>;
            })}
          </ul>
        )}
        <Submit></Submit>
      </form>
    </div>
  );
}
