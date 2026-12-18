import { useCallback } from "react";
import { useResource } from "../shared/useResource";
import type { KanbanApi } from "../api/kanban";

export function Reports({
  api,
  projectId,
  onClose,
}: {
  api: KanbanApi;
  projectId: number;
  onClose: () => void;
}) {
  const { data: reports, error } = useResource(
    useCallback(() => api.reports(projectId), [api, projectId]),
  );
  return (
    <section className="reports">
      <h3>
        Еженедельные отчёты{" "}
        <button className="link" onClick={onClose}>
          Закрыть
        </button>
      </h3>
      {error && <p className="error">{error}</p>}
      {reports?.length === 0 && <p>Отчётов пока нет.</p>}
      {reports?.map((r) => (
        <p key={r.date}>
          {new Date(r.date).toLocaleDateString("ru-RU")}: выполнено за неделю{" "}
          {r.completed}, всего задач {r.total}
        </p>
      ))}
    </section>
  );
}
