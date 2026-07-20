"use client";

import { useState } from "react";
import type { Lead } from "@/lib/types";
import LeadDetailModal from "@/components/LeadDetailModal";

export default function HomeClient({ leads }: { leads: Lead[] }) {
  const [leadSelecionadoId, setLeadSelecionadoId] = useState<number | null>(null);

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-4 text-lg font-semibold text-gray-900">Leads recentes</h1>

      <ul className="divide-y divide-gray-200 rounded-lg border border-gray-200 bg-white">
        {leads.map((lead) => (
          <li key={lead.id} className="flex items-center justify-between px-4 py-3">
            <button
              onClick={() => setLeadSelecionadoId(lead.id)}
              className="text-sm font-medium text-gray-900 hover:underline"
            >
              {lead.empresa}
            </button>
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <span>{lead.status}</span>
              <span>R$ {lead.valorContrato.toFixed(2)}</span>
            </div>
          </li>
        ))}
        {leads.length === 0 && (
          <li className="px-4 py-6 text-center text-sm text-gray-500">
            Nenhum lead cadastrado ainda.
          </li>
        )}
      </ul>

      <LeadDetailModal leadId={leadSelecionadoId} aoFechar={() => setLeadSelecionadoId(null)} />
    </div>
  );
}
