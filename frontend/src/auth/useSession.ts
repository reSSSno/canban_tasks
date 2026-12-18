import { useState } from "react";
import type { Session } from "../types";

function readSession(): Session | null {
  const token = localStorage.getItem("token");
  return token ? { token, name: localStorage.getItem("name") ?? "" } : null;
}

export function useSession() {
  const [session, setSession] = useState(readSession);
  function login({ token, name }: Session) {
    localStorage.setItem("token", token);
    localStorage.setItem("name", name);
    setSession({ token, name });
  }
  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("name");
    setSession(null);
  }
  return { session, login, logout };
}
