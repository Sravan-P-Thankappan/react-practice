import { useState } from "react";
import NewProject from "./components/NewProject";
import NoProjectSelected from "./components/NoProjectSelected";
import ProjectsSidebar from "./components/ProjectsSidebar";
import SelectedProject from "./components/SelectedProject";

function App() {
  const [projects, setProjects] = useState({
    selectedProjectId: undefined,
    projects: []
  });



  function handleStartAddProject() {
    setProjects((prev) => {
      return {
        ...prev,
        selectedProjectId: null
      }
    });
  }

  function handleAddProject(projectData) {
    setProjects((prev) => {

      return {
        ...prev,
        selectedProjectId: undefined, // for removing new project page temp soln
        projects: [...prev.projects, { id: Math.random(), ...projectData }]
      }
    })
  }

  function handleSelectProject(id) {
    setProjects((prev) => {
      return {
        ...prev,
        selectedProjectId: id
      }
    });
  }

  function handleDeleteProject() {
    setProjects((prev) => {
      return {
        ...prev,
        selectedProjectId: undefined,
        projects: prev.projects.filter((proj) => proj.id !== prev.selectedProjectId)
      }
    });
  }

  const project = projects.projects.find((proj) => proj.id == projects.selectedProjectId);
  let content = <SelectedProject project={project} onDelete={handleDeleteProject} />;

  if (projects.selectedProjectId === null) {
    content = <NewProject ondAddProject={handleAddProject} />
  } else if (projects.selectedProjectId === undefined) {
    content = <NoProjectSelected onStartAddProject={handleStartAddProject} />
  }

  return (
    <main className="h-screen my-8 flex gap-8">
      <ProjectsSidebar
        onStartAddProject={handleStartAddProject}
        projects={projects.projects}
        onSelectProject={handleSelectProject}
        selectedProjectId={projects.selectedProjectId}
      />
      {content}
    </main>
  );
}

export default App;
