import { notFound, redirect } from "next/navigation";
import { authorize, authorized, revoke } from "@/lib/proposals/access";
import { getProposal } from "@/lib/proposals/config";
import ProposalPage from "@/components/proposals/ProposalPage";
import styles from "@/components/proposals/Proposal.module.css";
import { brandAssets } from "@/lib/brand-assets";
import Image from "next/image";
export const dynamic = "force-dynamic";
export default async function Page({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ error?: string }> }) {
  const { slug } = await params;
  const proposal = getProposal(slug);
  if (!proposal) notFound();
  async function login(form: FormData) {
    "use server";
    if (!await authorize(slug, String(form.get("key") ?? ""))) redirect(`/propuestas/${slug}?error=1`);
    redirect(`/propuestas/${slug}`);
  }
  async function logout() { "use server"; await revoke(slug); redirect(`/propuestas/${slug}`); }
  if (!await authorized(slug)) return <main className={styles.login}><form action={login} className={styles.loginPanel}><Image src={brandAssets.wordmark.dark} alt="Automatizza" width={210} height={31}/><h1>Tu propuesta</h1><p>Introduce la clave de acceso facilitada por Automatizza.</p><label htmlFor="key">Clave de acceso</label><input id="key" name="key" type="password" required autoComplete="current-password" maxLength={256}/>{(await searchParams).error && <p role="alert">Clave incorrecta o acceso no habilitado.</p>}<button className="button button-primary">Acceder →</button></form></main>;
  return <ProposalPage proposal={proposal} logout={logout}/>;
}
