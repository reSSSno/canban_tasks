import { useCallback, useState } from "react";

export function useAction() {
  const [error, setError] = useState("");
  const run = useCallback(async (action: () => Promise<unknown>) => {
    setError("");
    try {
      await action();
    } catch (reason) {
      setError(
        reason instanceof Error
          ? reason.message
          : "Не удалось выполнить операцию",
      );
    }
  }, []);
  return { run, error, clearError: () => setError("") };
}
