export function createClient(token?: string) {
  async function request<T>(
    path: string,
    method: string,
    body?: unknown,
  ): Promise<T> {
    const headers = new Headers();
    if (token) headers.set("Authorization", "Bearer " + token);
    if (body !== undefined) headers.set("Content-Type", "application/json");
    const response = await fetch("/api" + path, {
      method,
      headers,
      body: JSON.stringify(body),
    });
    if (!response.ok) {
      const error = await response.json().catch(() => null);
      throw new Error(
        typeof error?.detail === "string"
          ? error.detail
          : "Ошибка запроса " + response.status,
      );
    }
    return response.json();
  }
  return {
    get: <T>(path: string) => request<T>(path, "GET"),
    post: <T = unknown>(path: string, body: unknown) =>
      request<T>(path, "POST", body),
    patch: <T>(path: string, body: unknown) => request<T>(path, "PATCH", body),
    remove: (path: string) => request(path, "DELETE"),
  };
}
