"use client";

import { useState } from "react";
import Link from "next/link";
import { logout } from "@/actions/auth";
import CriarLeadModal from "@/components/CriarLeadModal";
import type { CurrentUser, Role } from "@/lib/types";

const PODE_CRIAR_LEAD: Role[] = ["COORDENADOR", "ANALISTA"];

export default function AppShell({
  user,
  children,
}: {
  user: CurrentUser;
  children: React.ReactNode;
}) {
  const [modalAberto, setModalAberto] = useState(false);
  const [menuAberto, setMenuAberto] = useState(false);

  const podeCriarLead = PODE_CRIAR_LEAD.includes(user.role);

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <header className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
        <nav className="flex items-center gap-4">
          <button
            onClick={() => setModalAberto(true)}
            disabled={!podeCriarLead}
            title={podeCriarLead ? undefined : "Seu papel não permite criar leads"}
            className="rounded-md bg-gray-900 px-3 py-1.5 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            Criar Lead
          </button>
          <Link href="/" className="text-sm font-medium text-gray-700 hover:text-gray-900">
            Home
          </Link>
          <Link
            href="/analise-de-dados"
            className="text-sm font-medium text-gray-700 hover:text-gray-900"
          >
            Análise de Dados
          </Link>
        </nav>

        <div className="relative">
          <button
            onClick={() => setMenuAberto((v) => !v)}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-200 text-sm font-semibold text-gray-700"
          >
            {user.email.charAt(0).toUpperCase()}
          </button>
          {menuAberto && (
            <div className="absolute right-0 z-10 mt-2 w-44 rounded-md border border-gray-200 bg-white py-1 shadow-lg">
              <p className="truncate px-3 py-1 text-xs text-gray-500">{user.email}</p>
              <form action={logout}>
                <button
                  type="submit"
                  className="w-full px-3 py-1.5 text-left text-sm text-gray-700 hover:bg-gray-50"
                >
                  Sair
                </button>
              </form>
            </div>
          )}
        </div>
      </header>

      <main className="flex-1 bg-gray-50 p-6">{children}</main>

      <CriarLeadModal aberto={modalAberto} aoFechar={() => setModalAberto(false)} />
    </div>
  );
}
