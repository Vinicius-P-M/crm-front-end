const SPRING_API_URL = process.env.SPRING_API_URL ?? "http://localhost:8082";

type SpringFetchOptions = RequestInit & { token?: string | null };

// Wrapper fino sobre fetch: sempre roda no servidor (Server Components/Actions),
// então o token nunca é exposto ao navegador.
export async function springFetch(path: string, options: SpringFetchOptions = {}) {
  const { token, headers, ...rest } = options;

  return fetch(`${SPRING_API_URL}${path}`, {
    ...rest,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    cache: "no-store",
  });
}
