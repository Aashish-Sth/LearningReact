import { useRef, useState } from "react";

export default function AddProject({ addNewProject, cancel }) {
  const title = useRef("");
  const description = useRef("");
  const date = useRef(new Date());

  const [error, setError] = useState("");

  function handleSave() {
    if (
      title.current.value &&
      description.current.value &&
      date.current.value
    ) {
      addNewProject(
        title.current.value,
        description.current.value,
        date.current.value,
      );
      setError("");
    } else {
      setError("Please enter values for all the fields");
    }
  }
  return (
    <div className="flex flex-col w-full justify-center items-start pl-[14%] gap-4 ">
      <div className="flex flex-col w-full">
        <div className="flex self-end gap-3 pr-[25%]">
          <button
            onClick={() => cancel("noProjects")}
            className=" px-3 font-medium py-2 border-2 border-transparent hover:border-zinc-600  text-base text-black rounded-md "
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className=" px-3 bg-black text-white font-medium py-1  border-2 border-transparent hover:bg-white hover:text-black hover:border-black text-base rounded-md "
          >
            Save
          </button>
        </div>
        <label className="font-bold text-lg text-gray-600">TITLE</label>
        <input
          ref={title}
          className="border-b-2 text px-2 py-1 text-[18px] w-3/4 bg-gray-200 border-gray-300 focus:outline-none focus:border-black transition-colors duration-200"
          type="text"
        />
      </div>

      <div className="flex flex-col w-full">
        <label className="font-bold text-lg text-gray-600">DESCRIPTION</label>
        <textarea
          ref={description}
          className="border-b-2 text px-2 py-1 text-[18px] w-3/4 bg-gray-200 border-gray-300 focus:outline-none focus:border-black transition-colors duration-200"
          type="text"
        />
      </div>

      <div className="flex flex-col w-full">
        <label className="font-bold text-lg text-gray-600">DUE DATE</label>
        <input
          ref={date}
          className="border-b-2 text px-2 py-1 text-[18px] w-3/4 bg-gray-200 border-gray-300 focus:outline-none focus:border-black transition-colors duration-200"
          type="date"
        />
      </div>
      {error && <h1 className="text-red-600 font-medium">{error}</h1>}
    </div>
  );
}
