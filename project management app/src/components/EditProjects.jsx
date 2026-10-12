import { useRef } from "react";

export default function EditProjects({
  project,
  deleteProject,
  addTask,
  deleteTask,
}) {
  console.log(project);
  const formattedDate = new Date(project.dueDate).toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const task = useRef("");

  function handleAdd() {
    if (task.current.value) {
      addTask(task.current.value);
      task.current.value = "";
    }
  }

  return (
    <div className="flex flex-col w-full justify-center items-start pl-[14%] gap-4  ">
      <div className="flex w-full justify-between">
        <h1 className="text-4xl text-gray-700 font-bold">{project.title}</h1>
        <button
          onClick={() => deleteProject(project.id)}
          className="px-3 py-1 bg-slate-100 hover:bg-slate-200 hover:text-red-400 rounded-lg mr-[24%]"
        >
          Delete
        </button>
      </div>
      <p className="font-medium text-gray-500 text-lg">{formattedDate}</p>
      <p className="font-normal text-gray-700 text-lg">{project.description}</p>
      <div className="bg-gray-200 w-[76%] h-[2px] rounded-lg"></div>
      <h1 className="text-3xl font-bold text-gray-700">Tasks</h1>
      <div className="flex gap-4 w-full ">
        <input
          ref={task}
          className="border-b-2 max-w-[25%] text px-2 py-1 text-[18px] w-3/4 bg-gray-200 border-gray-300 focus:outline-none focus:border-black transition-colors duration-200"
          type="text"
        />
        <button
          onClick={handleAdd}
          className="px-3 py-1  bg-slate-100 hover:bg-slate-200 hover:text-black rounded-lg "
        >
          Add Task
        </button>
      </div>
      {project.tasks &&
        project.tasks.map((item, index) => (
          <div
            key={index}
            className="px-4 py-6 rounded-lg bg-gray-100 w-[65%] flex justify-between  "
          >
            <p className="font-medium">{item}</p>

            <button
              onClick={() => deleteTask(index)}
              className="px-3 py-1  hover:text-red-400 rounded-lg"
            >
              Clear
            </button>
          </div>
        ))}
    </div>
  );
}
