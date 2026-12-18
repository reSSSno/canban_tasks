export type Task = {
  id: number;
  column_id: number;
  title: string;
  description: string;
  priority: string;
  due_date: string | null;
  assignee_id: number | null;
};
export type Member = { id: number; name: string; email: string; role: Role };
export type Board = {
  role: Role;
  columns: { id: number; name: string; tasks: Task[] }[];
  members: Member[];
};
export type Project = { id: number; name: string; role: Role };

export type Session = { token: string; name: string };
export type Credentials = { name: string; email: string; password: string };
export type TaskChanges = Partial<Omit<Task, "id">>;
export type TaskComment = { id: number; text: string; author: string };
export type Report = { date: string; completed: number; total: number };
export type InviteRole = "участник" | "гость";
export type Role = "владелец" | InviteRole;
