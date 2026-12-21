"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { brandAssets } from "@/lib/brand-assets";
import type { Proposal } from "@/lib/proposals/config";
import heroStyles from "@/components/home/HeroSection.module.css";
import headerStyles from "@/components/layout/Header.module.css";
import styles from "./Proposal.module.css";

const navigation = [
  { label: "Essential", href: "#essential" },
  { label: "Módulos", href: "#modulos" },
  { label: "Presupuesto", href: "#presupuesto" },
];
export function ProposalHero({ proposal, logout }: { proposal: Proposal; logout: () => Promise<void> }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const titleEnd = proposal.title.indexOf(". ");
  const titleFirst = titleEnd >= 0 ? proposal.title.slice(0, titleEnd + 1) : proposal.title;
  const titleSecond = titleEnd >= 0 ? proposal.title.slice(titleEnd + 2) : "";

  return <>
    <header className={`site-header ${headerStyles.redesigned} ${headerStyles.overHero} ${!scrolled ? headerStyles.transparent : ""}`}>
      <Container className="header-inner editorial-container">
        <a className="brand" href="#inicio" aria-label="Automatizza, inicio de la propuesta"><Image src={scrolled ? brandAssets.wordmark.dark : brandAssets.wordmark.white} unoptimized alt="Automatizza" width={brandAssets.wordmark.width} height={brandAssets.wordmark.height} priority /></a>
        <nav className="desktop-navigation" aria-label="Secciones de la propuesta">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <form action={logout} className={headerStyles.actions}><button className="header-cta" type="submit"><span>Salir</span><span aria-hidden="true">↗</span></button></form>
        <details className="mobile-navigation" onKeyDown={event => {
          if (event.key === "Escape") { event.currentTarget.open = false; event.currentTarget.querySelector("summary")?.focus(); }
        }}>
          <summary aria-label="Menú de navegación"><span/><span/></summary>
          <nav aria-label="Secciones de la propuesta en móvil" onClick={event => { if ((event.target as HTMLElement).closest("a")) { const menu = event.currentTarget.closest("details"); if (menu) menu.open = false; } }}>
            {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
          </nav>
        </details>
      </Container>
    </header>
    <section id="inicio" className={`${heroStyles.hero} ${styles.hero}`} aria-labelledby="proposal-title">
      <Container className={styles.heroContent}>
        <p className={styles.heroBrand}>Automatizza Conta</p>
        <h1 id="proposal-title">{titleFirst}{titleSecond && <> <strong>{titleSecond}</strong></>}</h1>
        <p className={styles.heroDescription}>{proposal.introduction}</p>
        <a className={`button button-secondary ${styles.heroCta}`} href="#essential">Descubre Conta <span aria-hidden="true">↓</span></a>
      </Container>
    </section>
  </>;
}
