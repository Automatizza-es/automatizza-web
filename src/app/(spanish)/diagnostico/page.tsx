import Image from "next/image";
import Link from "next/link";
import { CampaignCards, CampaignFooter, CampaignHeader, Eyebrow, FactCard } from "@/components/campaign/CampaignLayout";
import { CampaignLink } from "@/components/campaign/CampaignLink";
import { ContactForm } from "@/components/contact/ContactForm";
import { isPrivacyPolicyReady, privacyPolicy } from "@/content/privacy";
import { DIAGNOSTIC_TITLE, selectCover, type Cover } from "@/lib/campaign";
import { getContactConfig } from "@/lib/contact/server";
import { canonicalUrl, pageMetadata } from "@/lib/seo";
import styles from "@/components/campaign/Campaign.module.css";

const photos = {
  luces: { src: "/images/campana-2027/luces.jpg", alt: "Guirnalda de luces azules que escribe Feliz 2027" },
  teclado: { src: "/images/campana-2027/teclado.jpg", alt: "Teclado con las teclas Ctrl, C y V desgastadas" },
};
const headlines = { luces: "Que 2027 trabaje para ti.", teclado: "Que 2027 no se vaya en copiar y pegar." };
const baseMetadata = pageMetadata("/diagnostico", DIAGNOSTIC_TITLE, "Diagnóstico de automatización gratis para empresas: 30 minutos para descubrir qué automatizar y cuánto tiempo puedes recuperar. Disponible hasta el 31 de enero.");
export const metadata = {
  ...baseMetadata,
  openGraph: { ...baseMetadata.openGraph, images: [{ alt: photos.teclado.alt, url: canonicalUrl(photos.teclado.src), width: 2048, height: 760 }] },
  twitter: { ...baseMetadata.twitter, images: [canonicalUrl(photos.teclado.src)] },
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
];

function CampaignPhoto({ photo, hero = false }: { photo: Cover; hero?: boolean }) {
  return (
    <div className={`${styles.photo} ${photo === "luces" ? styles.lights : styles.keyboard} ${hero ? styles.heroPhoto : styles.bannerPhoto}`}>
      <Image src={photos[photo].src} alt={photos[photo].alt} fill sizes="100vw" preload={hero} />
    </div>
  );
}

export const dynamic = "force-dynamic";

export default async function DiagnosticoPage({ searchParams }: { searchParams: Promise<{ portada?: string | string[] }> }) {
  const cover = selectCover((await searchParams).portada);
  const isLights = cover === "luces";
  const banner = isLights ? "teclado" : "luces";
  const { ready, testMode } = getContactConfig();
  return (
    <div className={styles.campaign}>
      <div className={`${styles.dark} ${isLights ? styles.lightsHero : styles.glow}`}>
        <CampaignHeader action={<CampaignLink className={styles.button} href="#reservar" event="diagnostico_reserva_clic" cover={cover}>Reservar diagnóstico</CampaignLink>} />
        <main>
          <section aria-labelledby="diagnostic-title">
            {isLights && <CampaignPhoto photo={cover} hero />}
            <div className={`${styles.container} ${styles.heroGrid} ${isLights ? styles.lightsCopy : styles.keyboardCopy}`}>
              <div>
                <Eyebrow>{isLights ? "Feliz 2027" : "De vuelta en 2027"}</Eyebrow>
                <h1 id="diagnostic-title">{isLights ? <>Que 2027 trabaje <span>para ti.</span></> : headlines[cover]}</h1>
                <p className={styles.heroDescription}><strong>Diagnóstico de automatización 2027:</strong> 30 minutos, gratis y sin compromiso, para descubrir qué procesos de tu empresa merece la pena automatizar y cuánto tiempo podrías recuperar este año.</p>
                <div className={styles.actions}>
                  <CampaignLink className={styles.button} href="#reservar" event="diagnostico_reserva_clic" cover={cover}>Reservar mi diagnóstico</CampaignLink>
                  <CampaignLink className={styles.textLink} href="/calculadora" event="diagnostico_calculadora_clic" cover={cover}>Calcular mi ahorro <span aria-hidden="true">→</span></CampaignLink>
                </div>
              </div>
              <FactCard title="En resumen" rows={[["Duración", "30 minutos"], ["Coste", "Gratuito"], ["Después", "Resumen por escrito"], ["Disponible", <span key="availability" className={styles.accent}>Hasta el 31 de enero</span>]]} />
            </div>
            {!isLights && <CampaignPhoto photo={cover} hero />}
          </section>
          <section className={styles.section} aria-labelledby="benefits-title">
            <div className={styles.container}>
              <Eyebrow>Qué te llevas</Eyebrow>
              <h2 id="benefits-title" className={styles.narrowTitle}>Una visión clara de por dónde empezar</h2>
              <CampaignCards cards={benefits} />
            </div>
          </section>
          <section className={`${styles.section} ${styles.lightSection}`} aria-labelledby="steps-title">
            <div className={styles.container}>
              <Eyebrow>Cómo funciona</Eyebrow>
              <h2 id="steps-title">Tres pasos, sin papeleo</h2>
              <CampaignCards cards={steps} numbered framed={false} />
            </div>
          </section>
          <section className={styles.section} aria-labelledby="projects-title">
            <div className={styles.container}>
              <Eyebrow>Proyectos reales</Eyebrow>
              <h2 id="projects-title">Experiencia en sectores muy distintos</h2>
              <CampaignCards cards={projects} project />
              <section className={styles.faq} aria-labelledby="faq-title">
                <h2 id="faq-title">Preguntas frecuentes</h2>
                <dl>
                  {questions.map(([question, answer]) => <div key={question}><dt>{question}</dt><dd>{answer}</dd></div>)}
                </dl>
              </section>
            </div>
          </section>
          <div className={styles.night}>
            <CampaignPhoto photo={banner} />
            <p className={`${styles.container} ${styles.bannerCaption}`}>{headlines[banner]}</p>
            <section id="reservar" className={`${styles.container} ${styles.reservation}`} aria-labelledby="reservation-title">
              <div>
                <Eyebrow>Reserva tu diagnóstico</Eyebrow>
                <h2 id="reservation-title">Empieza 2027 con menos trabajo manual</h2>
                <p>Déjanos tus datos y te escribimos para buscar un hueco. Disponible hasta el 31 de enero.</p>
                <p>O escríbenos a <a href="mailto:info@automatizza.es">info@automatizza.es</a></p>
              </div>
              <ContactForm key={cover} cover={cover} enabled={ready} testMode={testMode} privacyReady={isPrivacyPolicyReady()} policyVersion={privacyPolicy.version} controller={privacyPolicy.legalName} rightsEmail={privacyPolicy.rightsEmail} />
            </section>
          </div>
        </main>
        <CampaignFooter>
          <p>Automatizza · Grain Store Technology, S.L. · Castelldefels, Barcelona</p>
          <nav aria-label="Enlaces legales" className={styles.legal}>
            <Link href="/aviso-legal">Aviso legal</Link>
            <Link href="/politica-de-privacidad">Privacidad</Link>
            <Link href="/politica-de-cookies">Cookies</Link>
          </nav>
        </CampaignFooter>
      </div>
    </div>
  );
}
