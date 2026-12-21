export type FeatureId = "invoices" | "expenses" | "quotes" | "contacts" | "payments" | "companies" | "advisor" | "assistant";
export type Feature = { id: FeatureId; title: string; description: string; details: string[]; status: "available" | "planned"; note?: string };

// Availability must be confirmed against Conta before changing a status.
export const essential: Feature[] = [
  {
    id: "expenses",
    title: "Digitaliza facturas y tickets",
    description: "Sube un PDF o haz una fotografía de un ticket. Conta extrae los datos automáticamente para que solo tengas que revisarlos.",
    details: ["Identificación de proveedores, importes e IVA.", "Clasificación de gastos.", "Archivo y búsqueda de documentos.", "Reglas de clasificación personalizables."],
    status: "planned",
  },
  {
    id: "advisor",
    title: "Tu gestoría, al día",
    description: "Tu gestoría accede directamente a la documentación que le autorices. Consulta qué documentos ha revisado y cuáles siguen pendientes.",
    details: ["Acceso independiente para el gestor.", "Estados de revisión por documento.", "Exportación de facturas y documentación."],
    status: "planned",
  },
  {
    id: "invoices",
    title: "Facturación y VeriFactu",
    description: "Crea y envía tus facturas directamente desde Conta.",
    details: ["Numeración y series de facturación.", "Emisión y envío de facturas.", "Facturas rectificativas y recurrentes.", "Adaptación a VERI*FACTU incluida."],
    note: "El plazo legal de adaptación se ha ampliado hasta octubre de 2028. Conta estará preparado para activar VERI*FACTU y enviar los registros a Hacienda cuando lo decidáis.",
    status: "planned",
  },
  {
    id: "quotes",
    title: "Crea y envía presupuestos",
    description: "Prepara presupuestos profesionales directamente desde Conta.",
    details: ["Plantilla con tu imagen corporativa.", "Partidas, cantidades y precios editables.", "Envío al cliente y seguimiento del estado.", "Conversión de presupuestos en facturas."],
    status: "planned",
  },
  {
    id: "payments",
    title: "Cobros y pagos bajo control",
    description: "Consulta qué clientes te deben dinero y qué facturas tienes pendientes de pagar.",
    details: ["Registro de cobros y pagos totales o parciales.", "Seguimiento de vencimientos.", "Resumen de ingresos y gastos.", "Gestión sin necesidad de conectar tu banco."],
    status: "planned",
  },
  {
    id: "contacts",
    title: "Clientes y proveedores",
    description: "Toda la información de tus clientes y proveedores organizada y accesible.",
    details: ["Datos fiscales y de contacto.", "Historial de facturas y presupuestos.", "Importes pendientes de cobro y pago.", "Documentación asociada."],
    status: "planned",
  },
  {
    id: "assistant",
    title: "Habla con Conta",
    description: "Utiliza el asistente de inteligencia artificial desde la aplicación o directamente desde WhatsApp, mediante mensajes, fotografías o notas de voz.",
    details: ["Creación de facturas mediante instrucciones.", "Registro de tickets y gastos.", "Consultas de ingresos, gastos y cobros pendientes.", "Revisión y confirmación de los datos antes de ejecutar acciones."],
    status: "planned",
  },
  {
    id: "companies",
    title: "Varias empresas, una sola plataforma",
    description: "Gestiona tus empresas desde una misma cuenta, manteniendo su información fiscal y económica independiente.",
    details: ["Cambio de empresa sin cerrar sesión.", "Usuarios y permisos diferenciados.", "Separación de facturas, gastos y clientes.", "Control de acceso a la información."],
    status: "planned",
  },
];

export const modules = [
  {
    id: "projects",
    name: "Plus Proyectos",
    description: "Toda la documentación y el seguimiento económico de cada obra en un único expediente.",
    features: ["Planos, fotografías y contratos.", "Documentación de industriales.", "Presupuestos y facturas asociados.", "Control económico y pagos por obra.", "Seguimiento de desviaciones y rentabilidad."],
    status: "planned",
  },
  {
    id: "ai-quotes",
    name: "Plus Presupuestos IA",
    description: "Convierte los presupuestos recibidos de los industriales en presupuestos comerciales aplicando automáticamente las reglas propias del negocio.",
    features: ["Lectura de documentos de industriales.", "Extracción y organización de partidas.", "Aplicación de márgenes y reglas comerciales.", "Generación con una plantilla personalizada.", "Revisión y edición antes del envío."],
    status: "planned",
  },
] as const;
export type ModuleId = typeof modules[number]["id"];
export type Tariffs = {
  companies: { count: number; monthly: number }[];
  modules: Record<ModuleId, number>;
  standardSetup: number;
};
export type Implementation = { hourlyRate: number; hours: Record<ModuleId, number> };
export type Pricing = Tariffs & { implementation: Implementation };

export const implementationExplanation = "Adaptamos los módulos a vuestra forma de trabajar. La implantación incluye la definición de necesidades, personalización, desarrollo, pruebas y puesta en marcha. El importe se calcula sobre una estimación inicial de horas. Cualquier ampliación del alcance se acordará previamente.";
export const sharedModuleTerms = "Cada suplemento mensual se aplica una sola vez al conjunto contratado, siempre que ambas empresas compartan el alcance de personalización acordado.";

export function moduleQuote(pricing: Pricing, id: ModuleId) {
  const hours = pricing.implementation.hours[id];
  const hourlyRate = pricing.implementation.hourlyRate;
  return { monthly: pricing.modules[id], hours, hourlyRate, setup: Math.round(hours * hourlyRate * 100) / 100 };
}

export function calculate(pricing: Pricing, companies: number, selected: ModuleId[]) {
  const base = pricing.companies.find(option => option.count === companies);
  if (!base) throw new Error("Número de empresas no válido");

  const moduleLines = modules.filter(module => selected.includes(module.id))
    .map(module => ({ id: module.id, name: module.name, ...moduleQuote(pricing, module.id) }));
  const monthly = base.monthly + moduleLines.reduce((sum, module) => sum + module.monthly, 0);
  const hours = moduleLines.reduce((sum, module) => sum + module.hours, 0);
  const setup = pricing.standardSetup + moduleLines.reduce((sum, module) => sum + module.setup, 0);
  const annual = monthly * 12;

  return { baseMonthly: base.monthly, moduleLines, monthly, hours, setup, annual, firstYear: annual + setup };
}

const euroFormat = new Intl.NumberFormat("es-ES", {
  style: "currency", currency: "EUR", useGrouping: "always", maximumFractionDigits: 2, minimumFractionDigits: 0,
});
export const money = (amount: number) => euroFormat.format(amount);
