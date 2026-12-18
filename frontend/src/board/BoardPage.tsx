import { useState } from "react";
import type { KanbanApi } from "../api/kanban";
import type { Project } from "../types";
import { BoardView } from "../components/Board";
import { TaskDialog } from "../tasks/TaskDialog";
import { BoardHeader } from "./BoardHeader";
import { Reports } from "./Reports";
import { useAction } from "../shared/useAction";
import { useBoard } from "./useBoard";
import "./board.css";

interface Props {
  api: KanbanApi;
  project: Project;
  token: string;
}

export function BoardPage({ api, project, token }: Props) {
  const model = useBoard(api, project.id, token);
  const { board } = model;
  const [selectedId, selectTask] = useState<number | null>(null);
  const [showReports, setShowReports] = useState(false);
  const { run, error, clearError } = useAction();

  function createTask(columnId: number) {
    const title = prompt("Название задачи")?.trim();
    if (title) run(() => model.createTask(columnId, title));
  }
  if (!board && !model.error) return <p>Загрузка доски…</p>;
  if (!board)
    return (
      <button className="secondary error" onClick={model.refresh}>
        {model.error} · Повторить
      </button>
    );

  const selected = board.columns
    .flatMap((column) => column.tasks)
    .find((task) => task.id === selectedId);
  const isGuest = board.role === "гость";
  return (
    <>
      {error && (
        <div className="error banner" onClick={clearError}>
          {error} ×
        </div>
      )}
      {model.error && (
        <button className="secondary error" onClick={model.refresh}>
          {model.error} · Повторить
        </button>
      )}
      <BoardHeader
        name={project.name}
        board={board}
        onReports={() => setShowReports(true)}
        onInvite={(email, role) => run(() => model.invite(email, role))}
        onAddColumn={(name) => run(() => model.addColumn(name))}
      />
      <BoardView
        board={board}
        readOnly={isGuest}
        onOpen={(task) => selectTask(task.id)}
        onCreate={createTask}
        onMove={(id, column_id) => run(() => model.editTask(id, { column_id }))}
      />
      {showReports && (
        <Reports
          api={api}
          projectId={project.id}
          onClose={() => setShowReports(false)}
        />
      )}
      {selected && (
        <TaskDialog
          key={selected.id}
          selected={selected}
          members={board.members}
          api={api}
          isGuest={isGuest}
          revision={model.revision}
          onSave={(changes) => model.editTask(selected.id, changes)}
          onRemove={() => model.deleteTask(selected.id)}
          onClose={() => selectTask(null)}
        />
      )}
    </>
  );
}
