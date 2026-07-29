const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api/v1";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const isFormData = init?.body instanceof FormData;
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: isFormData ? init?.headers : { "Content-Type": "application/json", ...(init?.headers ?? {}) },
    ...init
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: "Request failed" }));
    throw new Error(error.detail ?? "Request failed");
  }

  return response.json() as Promise<T>;
}

export const apiClient = {
  chat: <T>(payload: unknown) => request<T>("/chat", { method: "POST", body: JSON.stringify(payload) }),
  upload: <T>(formData: FormData) => fetch(`${API_BASE_URL}/documents/upload`, { method: "POST", body: formData }).then(async (response) => {
    if (!response.ok) throw new Error((await response.json().catch(() => null))?.detail ?? "Upload failed");
    return response.json() as Promise<T>;
  }),
  workspaces: <T>() => request<T>("/workspaces"),
  tools: <T>(toolName: string, payload: unknown) => request<T>(`/tools/${toolName}`, { method: "POST", body: JSON.stringify(payload) })
};
