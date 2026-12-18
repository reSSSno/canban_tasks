import { useMemo, useState } from "react";
import { createKanbanApi } from "../api/kanban";
import { BoardPage } from "../board/BoardPage";
import { useResource } from "../shared/useResource";
import { useAction } from "../shared/useAction";
import type { Session } from "../types";
import { Sidebar } from "./Sidebar";
import "./workspace.css";

export function Workspace({
  session,
  logout,
}: {
  session: Session;
  logout: () => void;
}) {
  const api = useMemo(() => createKanbanApi(session.token), [session.token]);
  const projects = useResource(api.projects);
  const [selectedId, selectProject] = useState<number | null>(null);
  const project = projects.data?.find((item) => item.id === selectedId);
  const { run, error } = useAction();

  function createProject() {
    const name = prompt("Название нового проекта")?.trim();
    if (!name) return;
    run(async () => {
      const created = await api.createProject(name);
      await projects.refresh();
      selectProject(created.id);
    });
  }
  return (
    <div className="layout">
      <Sidebar
        me={session.name}
        projects={projects.data ?? []}
        project={selectedId}
        setProject={selectProject}
        createProject={createProject}
        logout={logout}
      />
      <main className="workspace">
        {error && (
          <p role="alert" className="error">
            {error}
          </p>
        )}
        {projects.error && (
          <button className="error secondary" onClick={projects.refresh}>
            {projects.error} · Повторить
          </button>
        )}
        {project ? (
          <BoardPage
            key={project.id}
            api={api}
            project={project}
            token={session.token}
          />
        ) : (
          <div className="welcome">
            <h1>Добро пожаловать!</h1>
            <p>Выберите проект или создайте новый.</p>
          </div>
        )}
      </main>
    </div>
  );
}
