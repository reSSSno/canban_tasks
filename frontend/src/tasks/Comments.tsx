import { useCallback, useState, type FormEvent } from "react";
import type { KanbanApi } from "../api/kanban";
import { useResource } from "../shared/useResource";
import { useAction } from "../shared/useAction";

interface Props {
  api: KanbanApi;
  taskId: number;
  revision: number;
  isGuest: boolean;
}
export function Comments({ api, taskId, revision, isGuest }: Props) {
  const [comment, setComment] = useState("");
  const { run, error } = useAction();
  const {
    data: comments,
    refresh,
    error: loadError,
  } = useResource(
    useCallback(() => api.comments(taskId), [api, taskId, revision]),
  );
  function submit(event: FormEvent) {
    event.preventDefault();
    run(async () => {
      await api.comment(taskId, comment);
      setComment("");
      await refresh();
    });
  }
  return (
    <>
      <h3>Комментарии</h3>
      {(error || loadError) && (
        <p className="error" role="alert">
          {error || loadError}
        </p>
      )}
      <div className="comments">
        {comments?.map((c) => (
          <div className="comment" key={c.id}>
            <b>{c.author}</b>
            <p>{c.text}</p>
          </div>
        ))}
      </div>
      {!isGuest && (
        <form onSubmit={submit}>
          <textarea
            required
            placeholder="Напишите комментарий"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
          <button>Отправить</button>
        </form>
      )}
    </>
  );
}
