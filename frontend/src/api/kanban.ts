import { createClient } from "./client";
import type {
  Board,
  Credentials,
  InviteRole,
  Project,
  Report,
  Session,
  Task,
  TaskChanges,
  TaskComment,
} from "../types";

const anonymous = createClient();
export const authApi = {
  login: ({ email, password }: Credentials) =>
    anonymous.post<Session>("/login", { email, password }),
  register: (data: Credentials) => anonymous.post("/register", data),
};

export function createKanbanApi(token: string) {
  const http = createClient(token);
  return {
    projects: () => http.get<Project[]>("/projects"),
    createProject: (name: string) =>
      http.post<{ id: number }>("/projects", { name }),
    board: (id: number) => http.get<Board>(`/projects/${id}/board`),
    reports: (id: number) => http.get<Report[]>(`/projects/${id}/reports`),
    invite: (id: number, email: string, role: InviteRole) =>
      http.post(`/projects/${id}/members`, { email, role }),
    addColumn: (id: number, name: string) =>
      http.post(`/projects/${id}/columns`, { name }),
    addTask: (column: number, title: string) =>
      http.post<Task>(`/columns/${column}/tasks`, { title }),
    updateTask: (id: number, changes: TaskChanges) =>
      http.patch<Task>(`/tasks/${id}`, changes),
    removeTask: (id: number) => http.remove(`/tasks/${id}`),
    comments: (id: number) => http.get<TaskComment[]>(`/tasks/${id}/comments`),
    comment: (id: number, text: string) =>
      http.post(`/tasks/${id}/comments`, { text }),
  };
}
export type KanbanApi = ReturnType<typeof createKanbanApi>;
