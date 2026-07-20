export type StatusLead = "PRIMEIRO_CONTATO" | "ENVIADA" | "ACEITA" | "RECUSADA";
export type Role = "COORDENADOR" | "ANALISTA" | "ESTAGIARIO";

export type Lead = {
  id: number;
  cnpj: string;
  empresa: string;
  valorContrato: number;
  status: StatusLead;
  dataUltimaAtualizacao: string;
};

export type CurrentUser = {
  email: string;
  role: Role;
};

export type StatusStat = {
  status: StatusLead;
  quantidade: number;
  valorTotal: number;
  percentualValor: number;
};

export type LeadStats = {
  porStatus: StatusStat[];
  totalQuantidade: number;
  totalValor: number;
};
