import type { Implementation, ModuleId, Pricing, Tariffs } from "./catalog";

export const generalTariffs: Tariffs = {
  companies: [{ count: 1, monthly: 29 }, { count: 2, monthly: 49 }],
  modules: { projects: 19, "ai-quotes": 19 },
  standardSetup: 0,
};

type ProposalConfig = Omit<Proposal, "pricing"> & {
  tariffOverrides?: Partial<Pick<Tariffs, "companies">> & { modules?: Partial<Tariffs["modules"]> };
  implementation: Implementation;
};

export type FeatureDemos = {
  payments: { receivable: number; payable: number };
  advisor: { period: string; shared: number; reviewed: number };
  assistant: { request: string; response: string };
};
export type ModuleDemos = {
  projects: { title: string; budgeted: number; executed: number; paid: number };
  "ai-quotes": { input: string; rules: string; output: string };
};
export type Proposal = {
  slug: string;
  sector: string;
  title: string;
  introduction: string;
  number: string;
  date: string;
  validity: string;
  customerDetails: string;
  includedUsers: string;
  featureDemos: FeatureDemos;
  moduleDemos: ModuleDemos;
  pricing: Pricing;
  allowedModules: ModuleId[];
  initialCompanies: number;
  initialModules: ModuleId[];
};

// Server-only configuration. Add a separate entry and access key for each customer.
const proposals: ProposalConfig[] = [{
  slug: "conta-inmobiliaria",
  sector: "Inmobiliaria y reformas",
  title: "Tus empresas. Una sola plataforma.",
  introduction: "Facturas, gastos y presupuestos en un mismo lugar.",
  number: "CONTA-2026-001",
  date: "21/12/2026",
  validity: "30 días (provisional)",
  customerDetails: "Razones sociales, NIF y domicilios pendientes de confirmar",
  includedUsers: "Sin límite",
  featureDemos: {
    payments: { receivable: 850, payable: 240 },
    advisor: { period: "Documentación del trimestre", shared: 42, reviewed: 38 },
    assistant: {
      request: "¿Qué facturas tengo pendientes de cobrar esta semana?",
      response: "Tienes dos facturas pendientes por un total de 1.850 €. Una de ellas, de 850 €, vence el viernes.",
    },
  },
  moduleDemos: {
    projects: { title: "Reforma integral de vivienda", budgeted: 24000, executed: 18500, paid: 15000 },
    "ai-quotes": { input: "Presupuesto del industrial", rules: "Tus propias reglas", output: "Presupuesto comercial editable" },
  },
  tariffOverrides: {
    companies: [{ count: 1, monthly: 29 }, { count: 2, monthly: 39 }],
    modules: { projects: 15, "ai-quotes": 15 },
  },
  implementation: { hourlyRate: 20, hours: { projects: 10, "ai-quotes": 15 } },
  allowedModules: ["projects", "ai-quotes"],
  initialCompanies: 2,
  initialModules: ["projects", "ai-quotes"],
}];
export function getProposal(slug: string): Proposal | undefined {
  const config = proposals.find(proposal => proposal.slug === slug);
  if (!config) return undefined;
  const { tariffOverrides, implementation, ...proposal } = config;
  return {
    ...proposal,
    pricing: {
      ...generalTariffs,
      companies: tariffOverrides?.companies ?? generalTariffs.companies,
      modules: { ...generalTariffs.modules, ...tariffOverrides?.modules },
      implementation,
    },
  };
}
