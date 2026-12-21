import { money, type Pricing } from "./catalog";

export const sources = [
  { label: "FactuPro · planes oficiales", url: "https://factupro.es/planes" },
  { label: "Holded · precios y prestaciones", url: "https://www.holded.com/es/precios" },
  { label: "Holded Academy · suscripción por NIF", url: "https://help.holded.com/es/articles/6939258-tu-suscripcion-a-holded" },
];
export const consulted = "21/12/2026";
export const comparisonPlans = ["FactuPro Estándar", "Holded Basic", "Holded Standard", "Conta Essential"];

type ComparisonRow = [label: string, ...plans: [string | boolean, string | boolean, string | boolean, string | boolean]];

export function comparisonRows(pricing: Pricing, includedUsers: string): ComparisonRow[] {
  const essentialPrice = (count: number) => {
    const option = pricing.companies.find(company => company.count === count);
    return option ? money(option.monthly) : "—";
  };

  return [
    ["Precio · 1 empresa", "15,95–19,95 €", "34 €", "69 €", essentialPrice(1)],
    ["Precio · 2 empresas", "31,90–39,90 €*", "68 €", "138 €", essentialPrice(2)],
    ["Usuarios incluidos", "5", "2", "4", includedUsers],
    ["Facturación y VeriFactu", true, true, true, true],
    ["Digitalización de gastos con IA", true, true, true, true],
    ["Asistente IA por WhatsApp", true, false, false, true],
    ["Acceso para gestoría", true, true, true, true],
    ["Gestión de proyectos", false, true, true, "Plus"],
  ];
}
