import { getToken } from "@/lib/session";
import { springFetch } from "@/lib/spring-api";
import type { CurrentUser } from "@/lib/types";

export async function getCurrentUser(): Promise<CurrentUser | null> {
  const token = await getToken();
  if (!token) return null;

  const res = await springFetch("/api/auth/me", { token });
  if (!res.ok) return null;

  return res.json();
}
