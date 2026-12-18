import { useDroppable, DndContext, type DragEndEvent } from "@dnd-kit/core";
import { TaskCard } from "../tasks/TaskCard";
import type { Board, Member, Task } from "../types";

interface Props {
  board: Board;
  readOnly: boolean;
  onOpen: (task: Task) => void;
  onCreate: (columnId: number) => void;
  onMove: (taskId: number, columnId: number) => void;
}
export function BoardView({
  board,
  readOnly,
  onOpen,
  onCreate,
  onMove,
}: Props) {
  function onDragEnd({ active, over }: DragEndEvent) {
    if (readOnly || !over) return;
    const task = board.columns
      .flatMap((column) => column.tasks)
      .find((item) => item.id === active.id);
    const target = board.columns.find((column) => column.id === over.id);
    if (task && target && task.column_id !== target.id)
      onMove(task.id, target.id);
  }
  return (
    <DndContext onDragEnd={onDragEnd}>
      <div className="board">
        {board.columns.map((c) => (
          <ColumnView
            key={c.id}
            column={c}
            members={board.members}
            readOnly={readOnly}
            onOpen={onOpen}
            onCreate={() => onCreate(c.id)}
          />
        ))}
      </div>
    </DndContext>
  );
}
interface ColumnViewProps {
  column: Board["columns"][number];
  members: Member[];
  readOnly: boolean;
  onOpen: (task: Task) => void;
  onCreate: () => void;
}

function ColumnView({
  column,
  members,
  readOnly,
  onOpen,
  onCreate,
}: ColumnViewProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  return (
    <section className={"column " + (isOver ? "over" : "")} ref={setNodeRef}>
      <div className="columnhead">
        <h3>{column.name}</h3>
        <span>{column.tasks.length}</span>
      </div>

      {column.tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          members={members}
          readOnly={readOnly}
          onOpen={() => onOpen(task)}
        />
      ))}

      {!readOnly && (
        <button className="addtask" onClick={onCreate}>
          + Добавить задачу
        </button>
      )}
    </section>
  );
}
