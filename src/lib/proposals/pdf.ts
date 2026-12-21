import { privacyPolicy } from "@/content/privacy";
import { calculate, essential, implementationExplanation, modules, money, sharedModuleTerms, type ModuleId } from "./catalog";
import type { Proposal } from "./config";

// A small text-only PDF using the standard Helvetica fonts and WinAnsi encoding.
// This keeps customer documents entirely server-side and requires no PDF service.
function pdfText(value: string) {
  return value.replace(/[€–—‘’“”→]/g, character => ({ "€": "\x80", "–": "-", "—": "-", "‘": "'", "’": "'", "“": '"', "”": '"', "→": ">" })[character] ?? character).replace(/[^\x20-\xff]/g, " ").replace(/[\\()]/g, "\\$&");
}
export function proposalPdf(proposal: Proposal, companies: number, selected: ModuleId[]) {
  const totals = calculate(proposal.pricing, companies, selected);
  const pages: string[] = [];
  let content = "";
  let y = 0;
  const line = (value: string, size = 10, bold = false) => {
    if (y < 65) newPage();
    content += `BT /${bold ? "F2" : "F1"} ${size} Tf 0.063 0.122 0.176 rg 48 ${y} Td (${pdfText(value)}) Tj ET\n`;
    y -= size + 5;
  };
  function newPage() {
    if (content) pages.push(content);
    content = "0.29 0.61 0.77 rg 48 790 499 4 re f\n";
    y = 767;
    line("AUTOMATIZZA  /  CONTA", 15, true);
    line(`${proposal.number}   |   ${proposal.date}   |   Propuesta privada`, 9);
    y -= 14;
  }
  function paragraph(value: string) {
    let buffer = "";
    for (const word of value.split(/\s+/)) {
      if (`${buffer} ${word}`.length > 83 && buffer) { line(buffer); buffer = word; }
      else buffer = buffer ? `${buffer} ${word}` : word;
    }
    if (buffer) line(buffer);
    y -= 3;
  }
  function heading(value: string) { if (y < 110) newPage(); y -= 9; line(value, 13, true); }
  newPage();
  line("Presupuesto comercial - Borrador para revisión", 18, true);
  heading("Emisor y cliente");
  paragraph(`${privacyPolicy.legalName} | NIF ${privacyPolicy.taxId} | ${privacyPolicy.address} | ${privacyPolicy.rightsEmail}`);
  paragraph(`${proposal.sector}. ${proposal.customerDetails}.`);
  paragraph(`Empresas incluidas: ${companies}.`);
  paragraph(`Usuarios incluidos: ${proposal.includedUsers}.`);

  heading("Cuota mensual recurrente");
  paragraph(`Conta Essential: ${money(totals.baseMonthly)}/mes.`);
  for (const item of totals.moduleLines) paragraph(`${item.name}: +${money(item.monthly)}/mes.`);
  paragraph(`Cuota mensual prevista: ${money(totals.monthly)}. Cuota anual equivalente: ${money(totals.annual)}.`);

  heading("Implantación personalizada - Pago único");
  paragraph(proposal.pricing.standardSetup === 0
    ? "Conta Essential: configuración estándar gratuita."
    : `Configuración estándar de Essential: ${money(proposal.pricing.standardSetup)}.`);
  for (const item of totals.moduleLines) {
    paragraph(`${item.name}: ${item.hours} h × ${money(item.hourlyRate)}/h = ${money(item.setup)}.`);
  }
  paragraph(totals.moduleLines.length
    ? `Total de implantación: ${totals.hours} h · ${money(totals.setup)}.`
    : totals.setup ? `Total de implantación: ${money(totals.setup)}.` : "Sin coste de implantación.");
  paragraph(`Total estimado del primer año: ${money(totals.firstYear)} (12 cuotas y pago único). Sin IVA.`);

  heading("¿Por qué hay un coste de implantación?");
  paragraph(implementationExplanation);
  if (totals.moduleLines.length) paragraph(sharedModuleTerms);

  heading("Condiciones de ejecución");
  paragraph("El desarrollo personalizado comenzará una vez aceptada la propuesta y acordado el alcance. Las capacidades previstas se confirmarán antes de su activación. La cuota de cada módulo comenzará cuando esté operativo.");
  paragraph("El cliente decidirá qué datos compartir con la gestoría. El acceso técnico, alojamiento y protección de datos deberán definirse y validarse. La infraestructura privada se valora aparte. La conexión bancaria automática, contabilidad integral, CRM, TPV y RRHH quedan fuera del alcance inicial.");

  newPage();
  heading("Alcance previsto de Conta Essential");
  for (const feature of essential) {
    paragraph(`${feature.title}: ${feature.details.join(" ")}`);
    if (feature.note) paragraph(feature.note);
  }
  heading("Alcance estimado de los módulos seleccionados");
  if (!totals.moduleLines.length) paragraph("Sin módulos adicionales.");
  for (const option of modules.filter(item => totals.moduleLines.some(line => line.id === item.id))) {
    paragraph(`${option.name}: ${option.features.join(" ")}`);
  }

  heading("Validez y aceptación");
  paragraph(`Validez: ${proposal.validity}. Horas e importes de implantación estimados según el alcance inicial.`);
  paragraph("Nombre y firma del cliente: __________________________  Fecha: ______________");

  pages.push(content);
  const objects = ["<< /Type /Catalog /Pages 2 0 R >>", `<< /Type /Pages /Kids [${pages.map((_, i) => `${5 + i * 2} 0 R`).join(" ")}] /Count ${pages.length} >>`, "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>", "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>"];
  pages.forEach((page, i) => {
    const stream = `${page}BT /F1 9 Tf 48 35 Td (Automatizza - ${i + 1} / ${pages.length}) Tj ET\n`;
    objects.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${6 + i * 2} 0 R >>`, `<< /Length ${Buffer.byteLength(stream,"latin1")} >>\nstream\n${stream}endstream`);
  });
  let pdf = "%PDF-1.4\n%\xe2\xe3\xcf\xd3\n";
  const offsets = [0];
  objects.forEach((object, i) => { offsets.push(Buffer.byteLength(pdf, "latin1")); pdf += `${i + 1} 0 obj\n${object}\nendobj\n`; });
  const xref = Buffer.byteLength(pdf, "latin1");
  pdf += `xref\n0 ${offsets.length}\n0000000000 65535 f \n${offsets.slice(1).map(offset => `${String(offset).padStart(10,"0")} 00000 n \n`).join("")}trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return new Uint8Array(Buffer.from(pdf, "latin1"));
}
