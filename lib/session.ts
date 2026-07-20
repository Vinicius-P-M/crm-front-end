import { cookies } from "next/headers";

const COOKIE_NAME = "crm_session";

export async function getToken(): Promise<string | null> {
  const store = await cookies();
  return store.get(COOKIE_NAME)?.value ?? null;
}

export async function setToken(token: string) {
  const store = await cookies();
  store.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24, // alinhado com jwt.expiration-ms do backend (24h)
  });
}

export async function clearToken() {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}
