import noProjects from "../assets/no-projects.png";
export default function NoProjects({ setState }) {
  return (
    <div className="flex flex-col w-full justify-center  items-center">
      <div className="flex flex-col gap-4 items-center">
        <img className="h-20 w-20" src={noProjects} alt="" />
        <p className="text-gray-600 font-bold text-3xl">No Projects Selected</p>
      </div>
      <div className="flex flex-col gap-4 items-center">
        <p className="text-gray-400 text-lg font-medium">
          Select a project or get started with a new one
        </p>
        <button
          onClick={() => setState("addProject")}
          className="bg-black  hover:bg-black/75 px-4 py-2 text-base text-slate-300 rounded-lg text-left"
        >
          Create new project
        </button>
      </div>
    </div>
  );
}
