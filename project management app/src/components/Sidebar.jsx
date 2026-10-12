export default function Sidebar({ projects, selectProject, addProject }) {
  return (
    <div>
      <div className="w-[320px] h-screen bg-black  rounded-tr-2xl flex justify-start gap-4 align-top p-10 flex-col">
        <p className="text-white font-bold text-3xl">YOUR PROJECTS</p>
        <button
          onClick={() => addProject("addProject")}
          className="bg-gray-600/60 w-[160px] hover:bg-gray-700/65 p-2 text-base text-slate-300 rounded-md text-left pl-7"
        >
          + Add Project
        </button>
        <div className="flex flex-col gap-1 mt-2">
          {projects.map((project) => (
            <div
              key={project.id}
              onClick={() => selectProject(project.id)}
              className="w-full hover:bg-white/15 px-2 py-1 rounded-md"
            >
              <h1 className="text-white/60 text-lg font-medium ml-3 hover:text-white cursor-pointer">
                {project.title}
              </h1>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
