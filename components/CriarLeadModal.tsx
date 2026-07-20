"use client";

import { useActionState, useEffect } from "react";
import { criarLead, type CriarLeadState } from "@/actions/leads";

const initialState: CriarLeadState = {};

export default function CriarLeadModal({
  aberto,
  aoFechar,
}: {
  aberto: boolean;
  aoFechar: () => void;
}) {
  const [state, formAction, isPending] = useActionState(criarLead, initialState);

  useEffect(() => {
    if (state.sucesso) {
      aoFechar();
    }
  }, [state.sucesso, aoFechar]);

  if (!aberto) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Criar Lead</h2>
          <button
            onClick={aoFechar}
            aria-label="Fechar"
            className="text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        </div>

        <form action={formAction} className="space-y-3">
          <Campo label="CNPJ" name="cnpj" erro={state.errors?.cnpj} />
          <Campo label="Empresa" name="empresa" erro={state.errors?.empresa} />
          <Campo
            label="Valor do Contrato"
            name="valorContrato"
            type="number"
            step="0.01"
            erro={state.errors?.valorContrato}
          />

          {state.errors?.geral && <p className="text-sm text-red-600">{state.errors.geral}</p>}

          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
          >
            {isPending ? "Criando..." : "CRIAR"}
          </button>
        </form>
      </div>
    </div>
  );
}

function Campo({
  label,
  name,
  erro,
  type = "text",
  step,
}: {
  label: string;
  name: string;
  erro?: string;
  type?: string;
  step?: string;
}) {
  return (
    <div className="space-y-1">
      <label htmlFor={name} className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        step={step}
        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
      />
      {erro && <p className="text-sm text-red-600">{erro}</p>}
    </div>
  );
}
