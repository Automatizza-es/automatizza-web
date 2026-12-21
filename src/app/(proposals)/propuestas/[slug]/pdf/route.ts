import { authorized } from "@/lib/proposals/access";
import { getProposal } from "@/lib/proposals/config";
import { proposalPdf } from "@/lib/proposals/pdf";
import type { ModuleId } from "@/lib/proposals/catalog";
export const dynamic = "force-dynamic";
export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const proposal = getProposal(slug);
  const headers = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow, noarchive" };
  if (!proposal || !await authorized(slug)) return new Response("No disponible", { status: 404, headers });
  const query = new URL(request.url).searchParams;
  const companies = Number(query.get("companies"));
  const selected = [...new Set((query.get("modules") ?? "").split(",").filter(Boolean))] as ModuleId[];
  if (!proposal.pricing.companies.some(option => option.count === companies) || selected.some(id => !proposal.allowedModules.includes(id))) return new Response("Configuración no válida", { status: 400, headers });
  return new Response(proposalPdf(proposal, companies, selected), { headers: { ...headers, "Content-Type": "application/pdf", "Content-Disposition": `attachment; filename="${proposal.number}.pdf"` } });
}
