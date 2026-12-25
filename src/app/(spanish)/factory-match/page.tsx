import Image from "next/image";
import Link from "next/link";
import { CampaignCards, CampaignFooter, CampaignHeader, CampaignLogo, Eyebrow, FactCard } from "@/components/campaign/CampaignLayout";
import { CampaignLink } from "@/components/campaign/CampaignLink";
import { EVENT_CAPACITY_LABEL, EVENT_DATE_LABEL, EVENT_REGISTRATION_URL, EVENT_TITLE } from "@/lib/campaign";
import { canonicalUrl, pageMetadata } from "@/lib/seo";
import styles from "@/components/campaign/Campaign.module.css";

const imageUrl = canonicalUrl("/images/campana-2027/luces.jpg");
const baseMetadata = pageMetadata("/factory-match", EVENT_TITLE, `Afterwork de lanzamiento de Automatizza. ${EVENT_DATE_LABEL}, de 19:00 a 21:00, en La Factory Coworking, Castelldefels.`);
export const metadata = {
  ...baseMetadata,
  ...(!EVENT_REGISTRATION_URL && { robots: { index: false, follow: false } }),
  openGraph: { ...baseMetadata.openGraph, images: [{ url: imageUrl, width: 964, height: 530, alt: "Guirnalda de luces que escribe Feliz 2027" }] },
  twitter: { ...baseMetadata.twitter, images: [imageUrl] },
};

const steps = [
  { title: "Te apuntas en un minuto", text: "Nos cuentas a qué te dedicas, qué ofreces y qué buscas este año." },
  { title: "Conoces gente de la zona", text: "Tu acreditación dice qué ofreces y qué buscas, y una pantalla muestra en directo qué se busca esa noche." },
  { title: "A las 9:00, tus contactos", text: "Recibes las tres personas que más te conviene conocer, con el porqué, y el directorio de la noche." },
];

function Registration({ label }: { label: string }) {
  return EVENT_REGISTRATION_URL
    ? <CampaignLink className={styles.button} href={EVENT_REGISTRATION_URL} event="factory_match_reserva_clic">{label}</CampaignLink>
    : <span className={`${styles.button} ${styles.unavailable}`}>Inscripción disponible muy pronto</span>;
}

export default function FactoryMatchPage() {
  return (
    <div className={styles.campaign}>
      <div className={`${styles.dark} ${styles.glow}`}>
        <CampaignHeader action={<Registration label="Reservar plaza" />} />
        <main>
          <section className={`${styles.container} ${styles.heroGrid} ${styles.eventHero}`} aria-labelledby="event-title">
            <div>
              <Eyebrow>Afterwork de lanzamiento</Eyebrow>
              <h1 id="event-title">Ven a conocernos. Al día siguiente, tus contactos ya organizados.</h1>
              <p className={styles.heroDescription}>Celebramos el lanzamiento de Automatizza con un afterwork en La Factory Coworking. Pica-pica, buena conversación y <strong>Factory Match</strong>, una automatización hecha por nosotros que te presenta a las personas que más te conviene conocer.</p>
              <div className={styles.actions}>
                <Registration label="Reservar mi plaza" />
                <Link className={styles.textLink} href="#como-funciona">Cómo funciona <span aria-hidden="true">→</span></Link>
              </div>
            </div>
            <FactCard title="El evento" rows={[
              ["Cuándo", <span key="date">{EVENT_DATE_LABEL}<br /><span>19:00 a 21:00</span></span>],
              ["Dónde", <span key="location">La Factory Coworking<br /><small>Av. Pineda, 2 · Castelldefels</small></span>],
              ["Precio", "Gratuito"],
              ["Plazas", <span key="capacity" className={styles.accent}>Limitadas a {EVENT_CAPACITY_LABEL}</span>],
            ]} />
          </section>
          <section id="como-funciona" className={styles.section} aria-labelledby="match-steps-title">
            <div className={styles.container}>
              <Eyebrow>Cómo funciona Factory Match</Eyebrow>
              <h2 id="match-steps-title" className={styles.eventStepsTitle}>Tú vienes a conversar. La automatización hace el resto.</h2>
              <CampaignCards cards={steps} numbered />
            </div>
          </section>
          <section className={`${styles.section} ${styles.lightSection}`} aria-labelledby="demo-title">
            <div className={`${styles.container} ${styles.eventDemo}`}>
              <div>
                <Eyebrow>Por qué lo hacemos así</Eyebrow>
                <h2 id="demo-title">Una demostración real de lo que hacemos</h2>
                <p>Factory Match recoge datos, los cruza con inteligencia artificial y envía a cada persona un correo personalizado, sin que nadie mueva un dedo. Es lo mismo que hacemos cada día en empresas: quitar trabajo manual y conectar información.</p>
                <p>Si funciona en una noche con decenas de personas, imagina lo que puede hacer en tu empresa.</p>
              </div>
              <aside className={styles.eventAside}>
                <h3>¿No puedes venir?</h3>
                <p>Durante enero ofrecemos el Diagnóstico de automatización 2027: 30 minutos, gratis y sin compromiso.</p>
                <Link className={`${styles.button} ${styles.outline}`} href="/diagnostico">Pedir mi diagnóstico</Link>
              </aside>
            </div>
          </section>
          <section className={`${styles.night} ${styles.eventClose}`} aria-labelledby="event-close-title">
            <div className={styles.container}>
              <h2 id="event-close-title">¿Te esperamos el {EVENT_DATE_LABEL}?</h2>
              <p>La inscripción se hace en la página del evento de La Factory, para que tu ficha entre directamente en Factory Match.</p>
              <Registration label="Reservar mi plaza →" />
              <p><small>Trae a quien quieras presentarnos: la entrada es libre para profesionales y empresas de la zona.</small></p>
            </div>
          </section>
        </main>
        <CampaignFooter>
          <div className={styles.organizers}>
            <span>Organizan</span>
            <CampaignLogo />
            <span>y</span>
            <Image src="/images/campana-2027/logo-lafactory.jpg" alt="La Factory Coworking" width={48} height={48} />
          </div>
        </CampaignFooter>
      </div>
    </div>
  );
}
