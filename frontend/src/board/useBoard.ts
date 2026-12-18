import { useCallback } from "react";
import type { KanbanApi } from "../api/kanban";
import type { InviteRole, TaskChanges } from "../types";
import { useResource } from "../shared/useResource";
import { useProjectEvents } from "./useProjectEvents";

export function useBoard(api: KanbanApi, projectId: number, token: string) {
  const revision = useProjectEvents(projectId, token);
  const load = useCallback(
    () => api.board(projectId),
    [api, projectId, revision],
  );
  const { data: board, error, refresh } = useResource(load);

  async function mutate(operation: Promise<unknown>) {
    await operation;
    await refresh();
  }
  return {
    board,
    error,
    refresh,
    revision,
    invite: (email: string, role: InviteRole) =>
      mutate(api.invite(projectId, email, role)),
    addColumn: (name: string) => mutate(api.addColumn(projectId, name)),
    createTask: (columnId: number, title: string) =>
      mutate(api.addTask(columnId, title)),
    editTask: (id: number, changes: TaskChanges) =>
      mutate(api.updateTask(id, changes)),
    deleteTask: (id: number) => mutate(api.removeTask(id)),
  };
}
