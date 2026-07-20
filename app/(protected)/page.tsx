import { getToken } from "@/lib/session";
import { springFetch } from "@/lib/spring-api";
import type { Lead } from "@/lib/types";
import HomeClient from "@/components/HomeClient";

export default async function HomePage() {
  const token = await getToken();
  const res = await springFetch("/api/leads/recentes", { token });
  const leads: Lead[] = res.ok ? await res.json() : [];

  return <HomeClient leads={leads} />;
}
