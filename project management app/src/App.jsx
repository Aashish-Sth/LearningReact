import { useState } from "react";
import AddProject from "./components/AddProject";
import EditProjects from "./components/EditProjects";
import NoProjects from "./components/NoProjects";
import Sidebar from "./components/Sidebar";

function App() {
  const [projectLog, updateProjectLog] = useState([]);
  const [sideMode, setSideMode] = useState("noProjects");
  const [activeProjectId, setActiveProjectId] = useState(0);

  let active;

  function addTask(task) {
    updateProjectLog((prevLog) =>
      prevLog.map((item) =>
        item.id === activeProjectId
          ? { ...item, tasks: [...item.tasks, task] }
          : item,
      ),
    );
  }

  function deleteTask(index) {
    updateProjectLog((prevLog) =>
      prevLog.map((item) =>
        item.id === activeProjectId
          ? { ...item, tasks: item.tasks.filter((_, i) => i !== index) }
          : item,
      ),
    );
  }

  function selectProject(id) {
    setActiveProjectId(id);
    setSideState("editProject");
  }

  function deleteProject(id) {
    updateProjectLog((prevlog) => prevlog.filter((item) => item.id !== id));
  }

  function getActiveProject() {
    active = projectLog.find((item) => item.id === activeProjectId);
    return active;
  }

  function setSideState(state) {
    setSideMode(state);
  }

  function updateLog(title, description, date) {
    updateProjectLog((prevLog) => [
      ...prevLog,
      {
        id: prevLog.length + 1,
        title: title,
        description: description,
        dueDate: date,
        tasks: [],
      },
    ]);
    setSideMode("noProjects");
  }
  return (
    <div className="flex">
      <Sidebar
        addProject={setSideMode}
        selectProject={selectProject}
        projects={projectLog}
      ></Sidebar>

      {sideMode === "addProject" ? (
        <AddProject cancel={setSideMode} addNewProject={updateLog}></AddProject>
      ) : sideMode === "editProject" ? (
        <EditProjects
          addTask={addTask}
          deleteProject={deleteProject}
          project={getActiveProject()}
          deleteTask={deleteTask}
        ></EditProjects>
      ) : (
        <NoProjects setState={setSideMode}></NoProjects>
      )}
    </div>
  );
}

export default App;
