import React from 'react';
import { useDraggable, useDroppable } from '@dnd-kit/core';
import type { Board, Member, Task } from '../types';

interface ColumnViewProps {
  column: Board['columns'][number];
  members: Member[];
  readOnly: boolean;
  onOpen: (task: Task) => void;
  onCreate: () => void;
}

interface TaskCardProps {
  task: Task;
  members: Member[];
  readOnly: boolean;
  onOpen: () => void;
}

export function ColumnView({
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
    <section
      className={'column ' + (isOver ? 'over' : '')}
      ref={setNodeRef}
    >
      <div className="columnhead">
        <h3>{column.name}</h3>
        <span>{column.tasks.length}</span>
      </div>

      {column.tasks.map(task => (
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

export function TaskCard({
  task,
  members,
  readOnly,
  onOpen,
}: TaskCardProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: task.id,
      disabled: readOnly,
    });

  const assignee = members.find(member => member.id === task.assignee_id);
  const dragTransform = transform
    ? `translate3d(${transform.x}px,${transform.y}px,0)`
    : undefined;

  return (
    <article
      ref={setNodeRef}
      className={'task ' + (isDragging ? 'dragging' : '')}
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
        <span>{assignee?.name || 'Без исполнителя'}</span>
        <span>{task.due_date || ''}</span>
      </div>
    </article>
  );
}
