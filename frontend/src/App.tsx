import { AuthPage } from "./auth/AuthPage";
import { useSession } from "./auth/useSession";
import { Workspace } from "./projects/Workspace";

export default function App() {
  const { session, login, logout } = useSession();
  return session ? (
    <Workspace session={session} logout={logout} />
  ) : (
    <AuthPage onLogin={login} />
  );
}
