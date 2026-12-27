import { CampaignCards, CampaignFaq, CampaignHeading, Eyebrow, FactCard } from "@/components/campaign/CampaignLayout";
import { CampaignLink } from "@/components/campaign/CampaignLink";
import { CampaignPhoto, campaignPhotos } from "@/components/campaign/CampaignPhoto";
import { ContactForm } from "@/components/contact/ContactForm";
import { EditorialMotion } from "@/components/home/EditorialMotion";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { isPrivacyPolicyReady, privacyPolicy } from "@/content/privacy";
import { DIAGNOSTIC_TITLE, selectCover } from "@/lib/campaign";
import { getContactConfig } from "@/lib/contact/server";
import { canonicalUrl, pageMetadata } from "@/lib/seo";
import hero from "@/components/home/HeroSection.module.css";
import styles from "@/components/campaign/Campaign.module.css";

const keyboard = campaignPhotos.teclado;
const headlines = { luces: "Que 2027 trabaje para ti.", teclado: "Que 2027 no se vaya en copiar y pegar." };
const baseMetadata = pageMetadata("/diagnostico", DIAGNOSTIC_TITLE, "Diagnóstico de automatización gratis para empresas: 30 minutos para descubrir qué automatizar y cuánto tiempo puedes recuperar. Disponible hasta el 31 de enero.");
export const metadata = {
  ...baseMetadata,
  openGraph: { ...baseMetadata.openGraph, images: [{ alt: keyboard.alt, url: canonicalUrl(keyboard.src), width: keyboard.width, height: keyboard.height }] },
  twitter: { ...baseMetadata.twitter, images: [canonicalUrl(keyboard.src)] },
};

const benefitIcons = [
  <path key="tasks" d="M3 5h14M3 10h10M3 15h6m4 1 2 2 5-6" />,
  <g key="time"><circle cx="12" cy="12" r="9" /><path d="M12 6v6l4 2" /></g>,
  <g key="share"><circle cx="5" cy="12" r="2" /><circle cx="18" cy="5" r="2" /><circle cx="18" cy="19" r="2" /><path d="m7 11 9-5M7 13l9 5" /></g>,
];
const benefits = [
  { title: "Qué automatizar primero", text: "Identificamos las tareas repetitivas que más tiempo consumen y cuáles tienen una solución sencilla." },
  { title: "Cuánto tiempo puedes recuperar", text: "Una estimación orientativa de las horas al año que hoy se van en trabajo manual." },
  { title: "Una propuesta para empezar", text: "Un primer paso concreto, con las herramientas que ya usas. Sin cambiarlo todo de golpe." },
].map((card, index) => ({
  ...card,
  icon: <svg className={styles.cardIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{benefitIcons[index]}</svg>,
}));
const steps = [
  { title: "Cuéntanos tu caso", text: "Rellena el formulario con el proceso que te gustaría mejorar. No necesitas tenerlo todo definido." },
  { title: "Hablamos 30 minutos", text: "Revisamos juntos cómo trabajáis hoy y dónde se pierde más tiempo." },
  { title: "Recibes el resumen", text: "Te enviamos por escrito las conclusiones y el primer paso recomendado. Tú decides si seguimos." },
];
const projects = [
  { title: "Industria", text: "Solicitudes, oportunidades y presupuestos en un mismo entorno." },
  { title: "Logística", text: "Recogidas y viajes registrados desde el móvil." },
  { title: "Coworking", text: "Reservas de salas y gestión diaria del espacio." },
  { title: "Clínicas dentales", text: "Facturas y tareas administrativas de la clínica, sin papeleo." },
  { title: "Automatizza Conta", label: "Producto propio", text: "Recibe facturas, conserva los originales y prepara borradores para revisión." },
];
const questions = [
  ["¿Tengo que saber ya qué quiero automatizar?", "No. Basta con que nos cuentes qué tareas os quitan más tiempo. Para eso sirve el diagnóstico."],
  ["¿Tiene algún coste o compromiso?", "Ninguno. Si después quieres seguir, te preparamos una propuesta con el alcance y el coste."],
  ["¿Tendré que cambiar mis herramientas?", "Normalmente no. Buscamos conectar las herramientas que ya usáis antes que sustituirlas."],
] as const;

export const dynamic = "force-dynamic";

export default async function DiagnosticoPage({ searchParams }: { searchParams: Promise<{ portada?: string | string[] }> }) {
  const cover = selectCover((await searchParams).portada);
  const isLights = cover === "luces";
  const banner = isLights ? "teclado" : "luces";
  const { ready, testMode } = getContactConfig();
  const introduction = (
    <div className={styles.heroCopy}>
      <Eyebrow>Diagnóstico de automatización 2027</Eyebrow>
      <h1 id="diagnostic-title" className={`${hero.title} ${styles.heroTitle}`}>
        {isLights ? <>Que 2027 <strong>trabaje para ti.</strong></> : <>Que 2027 no se vaya en <strong>copiar y pegar.</strong></>}
      </h1>
      <p className={`${hero.description} ${styles.heroDescription}`}>Descubre qué procesos de tu empresa podrías automatizar, cómo simplificar las tareas repetitivas y cuánto tiempo podrías recuperar.</p>
      <div className={`${hero.actions} ${styles.actions}`}>
        <CampaignLink className={`${hero.button} ${hero.primary} ${styles.diagnosticReserve}`} href="#reservar" event="diagnostico_reserva_clic" cover={cover}>Reservar mi diagnóstico <span aria-hidden="true">→</span></CampaignLink>
        <CampaignLink className={`${hero.button} ${hero.secondary} ${styles.diagnosticCalculator}`} href="/calculadora" event="diagnostico_calculadora_clic" cover={cover}>Calcular mi ahorro{isLights && <span aria-hidden="true"> →</span>}</CampaignLink>
      </div>
    </div>
  );
  const summary = <FactCard title="En resumen" showTitle={isLights} rows={[["Duración", "30 minutos"], ["Coste", "Gratuito y sin compromiso"], ["Después", "Resumen por escrito"], ["Disponible", "Hasta el 31 de enero"]]} />;

  return (
    <div className={styles.campaign} key={cover}>
      <EditorialMotion />
      <Header redesign overlayHero homeLinks showLanguage={false} />
      <main>
        <section className={`${styles.hero} ${styles.diagnosticHero}${isLights ? ` ${styles.lightsHero}` : ""}`} aria-labelledby="diagnostic-title">
          {isLights ? (
            <>
              <CampaignPhoto photo={cover} lead />
              <Container className={`editorial-container ${styles.diagnosticCopy} ${styles.lightsDetails}`}>
                {introduction}
                {summary}
              </Container>
            </>
          ) : (
            <>
              <div className={styles.diagnosticStage}>
                <CampaignPhoto photo={cover} lead />
                <Container className={`editorial-container ${styles.diagnosticCopy}`}>{introduction}</Container>
              </div>
              <Container className={`editorial-container ${styles.diagnosticFacts}`}>{summary}</Container>
            </>
          )}
        </section>

        <section className={`${styles.section} ${styles.surface}`} aria-labelledby="benefits-title">
          <Container className={`editorial-container ${styles.editorialSplit}`}>
            <CampaignHeading id="benefits-title" eyebrow="Qué te llevas">Una visión clara de por dónde empezar</CampaignHeading>
            <CampaignCards cards={benefits} />
          </Container>
        </section>

        <section className={styles.section} aria-labelledby="steps-title">
          <Container className="editorial-container">
            <CampaignHeading id="steps-title" eyebrow="Cómo funciona">Tres pasos, sin papeleo</CampaignHeading>
            <CampaignCards cards={steps} numbered />
          </Container>
        </section>

        <section className={`${styles.section} ${styles.surface}`} aria-labelledby="projects-title">
          <Container className="editorial-container">
            <CampaignHeading id="projects-title" eyebrow="Proyectos reales">Experiencia en sectores muy distintos</CampaignHeading>
            <CampaignCards cards={projects} project />
          </Container>
        </section>

        <section className={styles.section} aria-labelledby="faq-title">
          <Container className={`editorial-container ${styles.editorialSplit}`}>
            <CampaignHeading id="faq-title" eyebrow="Preguntas frecuentes">Antes de empezar</CampaignHeading>
            <CampaignFaq questions={questions} />
          </Container>
        </section>

        <div className={styles.dark}>
          <div className={styles.feature}>
            <Container className={`editorial-container ${styles.featureInner}`}>
              <CampaignPhoto photo={banner} />
              <p className={styles.bannerCaption} data-reveal>{headlines[banner]}</p>
            </Container>
          </div>
          <section id="reservar" tabIndex={-1} className={styles.reserveSection} aria-labelledby="reservation-title">
            <Container className={`editorial-container ${styles.reservation}`}>
              <div data-reveal>
                <Eyebrow>Reserva tu diagnóstico</Eyebrow>
                <h2 id="reservation-title">Empieza 2027 con menos trabajo manual</h2>
                <p>El diagnóstico es gratuito y sin compromiso. Déjanos tus datos y te escribimos para buscar un hueco. Disponible hasta el 31 de enero.</p>
                <p>O escríbenos a <a href="mailto:info@automatizza.es">info@automatizza.es</a></p>
                <p className={styles.company}>Automatizza · Grain Store Technology, S.L. · Castelldefels, Barcelona</p>
              </div>
              <div className={styles.formWrap} data-reveal>
                <ContactForm cover={cover} enabled={ready} testMode={testMode} privacyReady={isPrivacyPolicyReady()} policyVersion={privacyPolicy.version} controller={privacyPolicy.legalName} rightsEmail={privacyPolicy.rightsEmail} />
              </div>
            </Container>
          </section>
        </div>
      </main>
      <Footer homeLinks />
    </div>
  );
}
