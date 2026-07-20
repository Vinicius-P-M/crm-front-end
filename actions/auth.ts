"use server";

import { redirect } from "next/navigation";
import { springFetch } from "@/lib/spring-api";
import { setToken, clearToken } from "@/lib/session";

export type LoginState = { error?: string };

export async function login(_prevState: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "");
  const senha = String(formData.get("senha") ?? "");

  const res = await springFetch("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, senha }),
  });

  if (!res.ok) {
    return { error: "Credenciais inválidas. Tente novamente" };
  }

  const data = await res.json();
  await setToken(data.token);
  redirect("/");
}

export async function logout() {
  await clearToken();
  redirect("/login");
}
