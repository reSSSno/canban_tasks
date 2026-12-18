import type { Project } from "../types";
interface Props {
  me: string;
  projects: Project[];
  project: number | null;
  setProject: (id: number) => void;
  createProject: () => void;
  logout: () => void;
}
export function Sidebar({
  me,
  projects,
  project,
  setProject,
  createProject,
  logout,
}: Props) {
  return (
    <aside>
      <h2>◈ Командная доска</h2>
      <p className="muted">Пользователь: {me}</p>
      <h3>Проекты</h3>
      {projects.map((p) => (
        <button
          key={p.id}
          className={"project " + (project === p.id ? "active" : "")}
          onClick={() => setProject(p.id)}
        >
          {p.name}
          <small>{p.role}</small>
        </button>
      ))}
      <button onClick={createProject}>+ Новый проект</button>
      <button className="secondary logout" onClick={logout}>
        Выйти
      </button>
    </aside>
  );
}
