import { useState } from "react";
import type { KanbanApi } from "../api/kanban";
import type { Member, Task, TaskChanges } from "../types";
import { useAction } from "../shared/useAction";
import { Comments } from "./Comments";
import "./dialog.css";

interface Props {
  selected: Task;
  members: Member[];
  isGuest: boolean;
  api: KanbanApi;
  revision: number;
  onSave: (changes: TaskChanges) => Promise<void>;
  onRemove: () => Promise<void>;
  onClose: () => void;
}

function toDraft(task: Task) {
  return {
    title: task.title,
    description: task.description,
    priority: task.priority,
    due_date: task.due_date ?? "",
    assignee_id: task.assignee_id?.toString() ?? "",
  };
}
export function TaskDialog({
  selected,
  members,
  isGuest,
  api,
  revision,
  onSave,
  onRemove,
  onClose,
}: Props) {
  const [edited, setDraft] = useState<ReturnType<typeof toDraft> | null>(null);
  const draft = isGuest ? toDraft(selected) : (edited ?? toDraft(selected));
  const { run, error } = useAction();
  function save() {
    run(async () => {
      await onSave({
        title: draft.title,
        description: draft.description,
        priority: draft.priority,
        due_date: draft.due_date || null,
        assignee_id: draft.assignee_id ? Number(draft.assignee_id) : null,
      });
      setDraft(null);
    });
  }
  function remove() {
    if (confirm("Удалить задачу?")) run(onRemove);
  }
  return (
    <div className="overlay" onClick={onClose}>
      <section className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modalhead">
          <h2>Задача №{selected.id}</h2>
          <button className="secondary" onClick={onClose}>
            Закрыть
          </button>
        </div>
        <label>
          Название
          <input
            disabled={isGuest}
            value={draft.title}
            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
          />
        </label>
        <label>
          Описание
          <textarea
            disabled={isGuest}
            value={draft.description}
            onChange={(e) =>
              setDraft({ ...draft, description: e.target.value })
            }
          />
        </label>
        <label>
          Приоритет
          <select
            disabled={isGuest}
            value={draft.priority}
            onChange={(e) => setDraft({ ...draft, priority: e.target.value })}
          >
            {["Низкий", "Обычный", "Высокий", "Критический"].map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>
        <label>
          Срок
          <input
            disabled={isGuest}
            type="date"
            value={draft.due_date}
            onChange={(e) => setDraft({ ...draft, due_date: e.target.value })}
          />
        </label>
        <label>
          Исполнитель
          <select
            disabled={isGuest}
            value={draft.assignee_id}
            onChange={(e) =>
              setDraft({ ...draft, assignee_id: e.target.value })
            }
          >
            <option value="">Не назначен</option>
            {members
              .filter((m) => m.role !== "гость")
              .map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
          </select>
        </label>
        {!isGuest && (
          <div className="actions">
            <button onClick={save}>Сохранить</button>
            <button className="danger" onClick={remove}>
              Удалить
            </button>
          </div>
        )}
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        <Comments
          api={api}
          taskId={selected.id}
          revision={revision}
          isGuest={isGuest}
        />
      </section>
    </div>
  );
}
