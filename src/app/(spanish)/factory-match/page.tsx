import Image from "next/image";
import Link from "next/link";
import { CampaignCards, CampaignHeading, CampaignLogo, Eyebrow, FactCard } from "@/components/campaign/CampaignLayout";
import { CampaignLink } from "@/components/campaign/CampaignLink";
import { campaignPhotos } from "@/components/campaign/CampaignPhoto";
import { EditorialMotion } from "@/components/home/EditorialMotion";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { EVENT_CAPACITY_LABEL, EVENT_DATE_LABEL, EVENT_REGISTRATION_URL, EVENT_TITLE } from "@/lib/campaign";
import { canonicalUrl, pageMetadata } from "@/lib/seo";
import hero from "@/components/home/HeroSection.module.css";
import styles from "@/components/campaign/Campaign.module.css";

const { src, alt, width, height } = campaignPhotos.luces;
const imageUrl = canonicalUrl(src);
const baseMetadata = pageMetadata("/factory-match", EVENT_TITLE, `Afterwork de lanzamiento de Automatizza. ${EVENT_DATE_LABEL}, de 19:00 a 21:00, en La Factory Coworking, Castelldefels.`);
export const metadata = {
  ...baseMetadata,
  ...(!EVENT_REGISTRATION_URL && { robots: { index: false, follow: false } }),
  openGraph: { ...baseMetadata.openGraph, images: [{ url: imageUrl, width, height, alt }] },
  twitter: { ...baseMetadata.twitter, images: [imageUrl] },
};

const steps = [
  { title: "Te apuntas en un minuto", text: "Nos cuentas a qué te dedicas, qué ofreces y qué buscas este año." },
  { title: "Conoces gente de la zona", text: "Tu acreditación dice qué ofreces y qué buscas, y una pantalla muestra en directo qué se busca esa noche." },
  { title: "A las 9:00, tus contactos", text: "Recibes las tres personas que más te conviene conocer, con el porqué, y el directorio de la noche." },
];

function Registration({ label }: { label: string }) {
  return EVENT_REGISTRATION_URL
    ? <CampaignLink className={`${hero.button} ${hero.primary}`} href={EVENT_REGISTRATION_URL} event="factory_match_reserva_clic">{label} <span aria-hidden="true">→</span></CampaignLink>
    : <span className={styles.unavailable}>Inscripción disponible muy pronto</span>;
}

export default function FactoryMatchPage() {
  return (
    <div className={styles.campaign}>
      <EditorialMotion />
      <Header redesign overlayHero homeLinks showLanguage={false} />
      <main>
        <section className={`${styles.hero} ${styles.eventHero}`} aria-labelledby="event-title">
          <Container className={`editorial-container ${styles.heroGrid}`}>
            <div className={styles.heroCopy}>
              <Eyebrow>Factory Match · Afterwork de lanzamiento</Eyebrow>
              <h1 id="event-title" className={`${hero.title} ${styles.heroTitle}`}>Ven a conocernos. <strong>Al día siguiente, tus contactos ya organizados.</strong></h1>
              <p className={`${hero.description} ${styles.heroDescription}`}>Celebramos el lanzamiento de Automatizza con un afterwork en La Factory Coworking. Pica-pica, buena conversación y <strong>Factory Match</strong>, una automatización hecha por nosotros que te presenta a las personas que más te conviene conocer.</p>
              <div className={`${hero.actions} ${styles.actions}`}>
                <a className={`${hero.button} ${EVENT_REGISTRATION_URL ? hero.secondary : hero.primary}`} href="#como-funciona">Cómo funciona <span aria-hidden="true">→</span></a>
                <Registration label="Reservar mi plaza" />
              </div>
            </div>
            <div className={styles.eventPanel} data-reveal>
              <div className={styles.venue}>
                <Image src="/projects/la-factory/territori-creatiu.jpg" alt="Interior de La Factory Coworking" fill sizes="(max-width: 760px) 100vw, 430px" />
                <Image className={styles.venueLogo} src="/projects/la-factory/logo.png" alt="La Factory Coworking" width={52} height={52} />
              </div>
              <FactCard title="El evento" rows={[
                ["Cuándo", <span key="date">{EVENT_DATE_LABEL} · <span className={styles.hours}>19:00 a 21:00</span></span>],
                ["Dónde", <span key="location">La Factory Coworking<br /><small>Av. Pineda, 2 · Castelldefels</small></span>],
                ["Precio", "Gratuito"],
                ["Plazas", `Limitadas a ${EVENT_CAPACITY_LABEL}`],
              ]} />
            </div>
          </Container>
        </section>

        <section id="como-funciona" tabIndex={-1} className={`${styles.section} ${styles.surface} ${styles.matchSteps}`} aria-labelledby="match-steps-title">
          <Container className="editorial-container">
            <CampaignHeading id="match-steps-title" eyebrow="Cómo funciona Factory Match">Tú vienes a conversar. La automatización hace el resto.</CampaignHeading>
            <CampaignCards cards={steps} numbered />
          </Container>
        </section>

        <section className={styles.section} aria-labelledby="demo-title">
          <Container className={`editorial-container ${styles.editorialSplit} ${styles.eventDemo}`}>
            <div>
              <CampaignHeading id="demo-title" eyebrow="Por qué lo hacemos así">Una demostración real de lo que hacemos</CampaignHeading>
              <div className={styles.prose} data-reveal>
                <p>Factory Match recoge datos, los cruza con inteligencia artificial y envía a cada persona un correo personalizado, sin que nadie mueva un dedo. Es lo mismo que hacemos cada día en empresas: quitar trabajo manual y conectar información.</p>
                <p>Si funciona en una noche con decenas de personas, imagina lo que puede hacer en tu empresa.</p>
              </div>
            </div>
            <aside className={styles.eventAside} data-reveal>
              <h3>¿No puedes venir?</h3>
              <p>Durante enero ofrecemos el Diagnóstico de automatización 2027: 30 minutos, gratis y sin compromiso.</p>
              <Link className={`${hero.button} ${styles.outline}`} href="/diagnostico">Pedir mi diagnóstico <span aria-hidden="true">→</span></Link>
            </aside>
          </Container>
        </section>

        <section className={`${styles.dark} ${styles.eventClose}`} aria-labelledby="event-close-title">
          <Container className="editorial-container">
            <div data-reveal>
              <h2 id="event-close-title">¿Te esperamos el {EVENT_DATE_LABEL}?</h2>
              <p>La inscripción se hace en la página del evento de La Factory, para que tu ficha entre directamente en Factory Match.</p>
              <Registration label="Reservar mi plaza" />
              <p><small>Trae a quien quieras presentarnos: la entrada es libre para profesionales y empresas de la zona.</small></p>
            </div>
            <div className={styles.organizers}>
              <span>Organizan</span>
              <CampaignLogo />
              <span>y</span>
              <Image src="/projects/la-factory/logo.png" alt="La Factory Coworking" width={42} height={42} />
            </div>
          </Container>
        </section>
      </main>
      <Footer homeLinks />
    </div>
  );
}
