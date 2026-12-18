import { useState, type FormEvent } from "react";
import { authApi } from "../api/kanban";
import { useAction } from "../shared/useAction";
import type { Session } from "../types";
import "./auth.css";

export function AuthPage({ onLogin }: { onLogin: (session: Session) => void }) {
  const [register, setRegister] = useState(false);
  const [auth, setAuth] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const { run, error, clearError } = useAction();

  function authSubmit(event: FormEvent) {
    event.preventDefault();
    setMessage("");
    run(async () => {
      if (register) {
        await authApi.register(auth);
        setRegister(false);
        setMessage("Регистрация завершена. Войдите в систему.");
      } else {
        onLogin(await authApi.login(auth));
      }
    });
  }
  return (
    <main className="auth">
      <section className="panel">
        <h1>Командная доска задач</h1>
        <p>Планируйте работу вместе</p>
        <form onSubmit={authSubmit}>
          {register && (
            <input
              required
              placeholder="Ваше имя"
              value={auth.name}
              onChange={(e) => setAuth({ ...auth, name: e.target.value })}
            />
          )}
          <input
            required
            type="email"
            placeholder="Электронная почта"
            value={auth.email}
            onChange={(e) => setAuth({ ...auth, email: e.target.value })}
          />
          <input
            required
            type="password"
            minLength={8}
            placeholder="Пароль (не менее 8 символов)"
            value={auth.password}
            onChange={(e) => setAuth({ ...auth, password: e.target.value })}
          />
          <button>{register ? "Зарегистрироваться" : "Войти"}</button>
        </form>
        <button
          className="link"
          onClick={() => {
            clearError();
            setMessage("");
            setRegister(!register);
          }}
        >
          {register ? "Уже есть аккаунт? Войти" : "Создать аккаунт"}
        </button>
        {message && <p role="status">{message}</p>}{" "}
        {error && <p className="error">{error}</p>}
      </section>
    </main>
  );
}
