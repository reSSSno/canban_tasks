import { useDraggable } from "@dnd-kit/core";
import type { Member, Task } from "../types";
interface TaskCardProps {
  task: Task;
  members: Member[];
  readOnly: boolean;
  onOpen: () => void;
}

export function TaskCard({ task, members, readOnly, onOpen }: TaskCardProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: task.id,
      disabled: readOnly,
    });

  const assignee = members.find((member) => member.id === task.assignee_id);
  const dragTransform = transform
    ? `translate3d(${transform.x}px,${transform.y}px,0)`
    : undefined;

  return (
    <article
      ref={setNodeRef}
      className={"task " + (isDragging ? "dragging" : "")}
      style={{ transform: dragTransform }}
    >
      <div className="tasktop">
        <span className="priority">{task.priority}</span>

        {!readOnly && (
          <span
            className="handle"
            {...listeners}
            {...attributes}
            aria-label="Перетащить задачу"
          >
            ⠿
          </span>
        )}
      </div>

      <button className="tasktitle" onClick={onOpen}>
        {task.title}
      </button>

      <p>{task.description.slice(0, 90)}</p>

      <div className="taskfoot">
        <span>{assignee?.name || "Без исполнителя"}</span>
        <span>{task.due_date || ""}</span>
      </div>
    </article>
  );
}
