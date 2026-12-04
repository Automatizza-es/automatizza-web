"use client";

import { useI18n } from "@/components/i18n/LocaleProvider";

import { Container } from "@/components/layout/Container";
import { ProjectShowcase } from "@/components/projects/ProjectShowcase";
import styles from "./ProjectsSection.module.css";
import { SectionHeading } from "./SectionHeading";
import Link from "next/link";

export function ProjectsSection() {
  const { t, locale } = useI18n();
  return (
    <section className={`projects-section projects-home ${styles.section}`} id="proyectos" aria-labelledby="projects-title">
      <Container className="editorial-container">
        <SectionHeading
          id="projects-title"
          eyebrow={t("PROYECTOS REALES")}
          title={t("Soluciones construidas para necesidades reales")}
          description={t("Cada proyecto parte de una necesidad concreta y se construye en función de cómo trabaja realmente cada empresa.")}
          reveal
        />

        <ProjectShowcase />
        {locale === "es" && <aside className={styles.conta} aria-labelledby="conta-title">
          <div>
            <h3 id="conta-title">Automatizza Conta</h3>
            <p>Recibe facturas, conserva los originales y prepara borradores para revisión humana. En las empresas habilitadas, la integración opcional con Gmail importa los adjuntos de los correos etiquetados para procesar facturas.</p>
          </div>
          <nav className={styles.contaLinks} aria-label="Información de Automatizza Conta">
            <a href="https://workspace.automatizza.es/conta">Acceder a Conta <span aria-hidden="true">↗</span></a>
            <Link href="/privacidad-automatizza-conta">Privacidad de Conta <span aria-hidden="true">→</span></Link>
          </nav>
        </aside>}
      </Container>
    </section>
  );
}
