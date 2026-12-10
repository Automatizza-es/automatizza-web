"use client";

import { useI18n } from "@/components/i18n/LocaleProvider";

import Link from "@/components/i18n/LocaleLink";

import headingStyles from "./SectionHeading.module.css";

import { Container } from "@/components/layout/Container";
import styles from "./AboutSection.module.css";
import { ContextualText } from "@/components/links/ContextualText";
import { localizeHref } from "@/lib/i18n/routes";

export function AboutSection({ companyName }: { companyName: string }) {
  const { t, locale } = useI18n();
  return (
    <section className={styles.section} id="sobre-automatizza" aria-labelledby="about-title">
      <Container className="editorial-container">
        <div className={headingStyles.theme} data-reveal>
          <p className={`section-eyebrow ${styles.eyebrow}`}>{t("SOBRE AUTOMATIZZA")}</p>
          <div className={styles.introduction}>
            <div className={styles.statement}>
              <h2 id="about-title">{t("Tecnología con los pies en el negocio.")}</h2>
              <p className={styles.highlight}>{t("De necesidades reales ")}<br />{t("a soluciones que funcionan.")}</p>
            </div>
            <div className={styles.copy}>
              <p className={styles.description}>{t("En Automatizza ayudamos a las pequeñas y medianas empresas a crecer con más capacidad y menos complejidad, poniendo a su alcance tecnología que les permita trabajar mejor, ser más competitivas y aprovechar mejor su tiempo.")}</p>
              <p className={styles.location}>{t("Automatizza es la marca comercial de {company}. Nuestro sitio oficial es automatizza.es.", { company: companyName.replace(/\.$/, "") })}</p>
              <p className={styles.location}><ContextualText
                text={t("Desarrollamos software a medida, automatización de procesos e inteligencia artificial para empresas.")}
                links={[
                  { phrase: t("software a medida"), href: localizeHref("/servicios/software-a-medida", locale) },
                  { phrase: t("automatización de procesos"), href: localizeHref("/servicios/automatizacion-de-procesos", locale) },
                  { phrase: t("inteligencia artificial"), href: localizeHref("/servicios/inteligencia-artificial-para-empresas", locale) },
                ]} /></p>
              {locale === "es" && <p className={styles.location}>Trabajamos desde Castelldefels, con empresas de distintas ubicaciones. <Link href="/castelldefels">Automatización y software a medida en Castelldefels</Link>.</p>}
              <p className={styles.detail}>{t("Trabajar mejor. Vivir mejor.")}</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
