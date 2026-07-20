"use client";

import { useEffect, useState } from "react";
import { buscarLead } from "@/actions/leads";
import type { Lead } from "@/lib/types";

export default function LeadDetailModal({
  leadId,
  aoFechar,
}: {
  leadId: number | null;
  aoFechar: () => void;
}) {
  const [lead, setLead] = useState<Lead | null>(null);
  const [carregando, setCarregando] = useState(false);

  useEffect(() => {
    if (leadId === null) {
      setLead(null);
      return;
    }
    setCarregando(true);
    buscarLead(leadId).then((resultado) => {
      setLead(resultado);
      setCarregando(false);
    });
  }, [leadId]);

  if (leadId === null) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Detalhes do Lead</h2>
          <button
            onClick={aoFechar}
            aria-label="Fechar"
            className="text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        </div>

        {carregando && <p className="text-sm text-gray-500">Carregando...</p>}

        {!carregando && lead && (
          <dl className="space-y-2 text-sm">
            <Linha rotulo="Empresa" valor={lead.empresa} />
            <Linha rotulo="CNPJ" valor={lead.cnpj} />
            <Linha rotulo="Status" valor={lead.status} />
            <Linha rotulo="Valor do Contrato" valor={`R$ ${lead.valorContrato.toFixed(2)}`} />
            <Linha rotulo="Última atualização" valor={lead.dataUltimaAtualizacao} />
          </dl>
        )}

        {!carregando && !lead && (
          <p className="text-sm text-red-600">Não foi possível carregar este lead.</p>
        )}
      </div>
    </div>
  );
}

function Linha({ rotulo, valor }: { rotulo: string; valor: string }) {
  return (
    <div className="flex justify-between border-b border-gray-100 pb-1">
      <dt className="text-gray-500">{rotulo}</dt>
      <dd className="font-medium text-gray-900">{valor}</dd>
    </div>
  );
}
