import type { Board, InviteRole } from "../types";

interface Props {
  name: string;
  board: Board;
  onReports: () => void;
  onInvite: (email: string, role: InviteRole) => void;
  onAddColumn: (name: string) => void;
}
export function BoardHeader({
  name,
  board,
  onReports,
  onInvite,
  onAddColumn,
}: Props) {
  function invite() {
    const email = prompt("Email зарегистрированного пользователя")?.trim();
    if (!email) return;
    const role = prompt("Роль: участник или гость", "участник");
    if (role === "участник" || role === "гость") onInvite(email, role);
  }
  function addColumn() {
    const title = prompt("Название колонки")?.trim();
    if (title) onAddColumn(title);
  }
  return (
    <>
      <header>
        <div>
          <h1>{name}</h1>
          <p className="muted">Ваша роль: {board.role}</p>
        </div>
        <div className="actions">
          <button className="secondary" onClick={onReports}>
            Отчёты
          </button>
          {board.role === "владелец" && (
            <button className="secondary" onClick={invite}>
              + Участник
            </button>
          )}
          {board.role !== "гость" && (
            <button onClick={addColumn}>+ Колонка</button>
          )}
        </div>
      </header>
      <div className="people">
        Участники:{" "}
        {board.members.map((m) => m.name + " (" + m.role + ")").join(", ")}
      </div>
    </>
  );
}
