import { useCallback, useEffect, useRef, useState } from "react";

export function useResource<T>(load: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState("");
  const latest = useRef(0);

  const refresh = useCallback(async () => {
    const revision = ++latest.current;
    try {
      const result = await load();
      if (revision !== latest.current) return;
      setData(result);
      setError("");
    } catch (reason) {
      if (revision === latest.current)
        setError(reason instanceof Error ? reason.message : "Ошибка загрузки");
    }
  }, [load]);

  useEffect(() => {
    refresh();
    return () => {
      latest.current++;
    };
  }, [refresh]);
  return { data, error, refresh };
}
