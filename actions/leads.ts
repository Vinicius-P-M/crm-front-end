"use server";

import { revalidatePath } from "next/cache";
import { getToken } from "@/lib/session";
import { springFetch } from "@/lib/spring-api";
import type { Lead } from "@/lib/types";

export type CriarLeadState = {
  errors?: Record<string, string>;
  sucesso?: boolean;
};

export async function criarLead(_prevState: CriarLeadState, formData: FormData): Promise<CriarLeadState> {
  const token = await getToken();

  const body = {
    cnpj: String(formData.get("cnpj") ?? ""),
    empresa: String(formData.get("empresa") ?? ""),
    valorContrato: Number(formData.get("valorContrato")),
  };

  const res = await springFetch("/api/leads", {
    method: "POST",
    token,
    body: JSON.stringify(body),
  });

  if (res.status === 400) {
    const errors = await res.json();
    return { errors };
  }

  if (!res.ok) {
    return { errors: { geral: "Não foi possível criar o lead. Tente novamente." } };
  }

  revalidatePath("/");
  revalidatePath("/analise-de-dados");
  return { sucesso: true };
}

export async function buscarLead(id: number): Promise<Lead | null> {
  const token = await getToken();
  const res = await springFetch(`/api/leads/${id}`, { token });
  if (!res.ok) return null;
  return res.json();
}
