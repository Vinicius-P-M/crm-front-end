import { getToken } from "@/lib/session";
import { springFetch } from "@/lib/spring-api";
import type { LeadStats } from "@/lib/types";

export default async function AnaliseDeDadosPage() {
  const token = await getToken();
  const res = await springFetch("/api/leads/stats", { token });
  const stats: LeadStats = res.ok
    ? await res.json()
    : { porStatus: [], totalQuantidade: 0, totalValor: 0 };

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-4 text-lg font-semibold text-gray-900">Análise de Dados</h1>

      <table className="w-full overflow-hidden rounded-lg border border-gray-200 bg-white text-sm">
        <thead className="bg-gray-50 text-left text-gray-600">
          <tr>
            <th className="px-4 py-2 font-medium">Status</th>
            <th className="px-4 py-2 font-medium">Valor Contrato</th>
            <th className="px-4 py-2 font-medium">Nº de Leads</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {stats.porStatus.map((item) => (
            <tr key={item.status}>
              <td className="px-4 py-2">{item.status}</td>
              <td className="px-4 py-2">
                R$ {item.valorTotal.toFixed(2)} ({item.percentualValor.toFixed(1)}%)
              </td>
              <td className="px-4 py-2">{item.quantidade}</td>
            </tr>
          ))}
          {stats.porStatus.length === 0 && (
            <tr>
              <td colSpan={3} className="px-4 py-6 text-center text-gray-500">
                Nenhum dado disponível ainda.
              </td>
            </tr>
          )}
        </tbody>
        <tfoot>
          <tr className="border-t border-gray-200 font-semibold">
            <td className="px-4 py-2">Total</td>
            <td className="px-4 py-2">R$ {stats.totalValor.toFixed(2)} (100%)</td>
            <td className="px-4 py-2">{stats.totalQuantidade}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
