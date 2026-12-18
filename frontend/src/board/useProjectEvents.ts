import { useEffect, useState } from "react";

export function useProjectEvents(projectId: number, token: string) {
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    const url = new URL("/ws/projects/" + projectId, location.href);
    url.protocol = location.protocol === "https:" ? "wss:" : "ws:";
    url.searchParams.set("token", token);
    let socket: WebSocket;
    let retry: number | undefined;
    function connect() {
      socket = new WebSocket(url);
      const refresh = () => setRevision((value) => value + 1);
      socket.onmessage = refresh;
      if (retry !== undefined) socket.onopen = refresh;
      socket.onclose = () => {
        retry = window.setTimeout(connect, 2500);
      };
    }
    connect();
    return () => {
      clearTimeout(retry);
      socket.onclose = socket.onmessage = socket.onopen = null;
      socket.close();
    };
  }, [projectId, token]);
  return revision;
}
