import Image from "next/image";
import Link from "@/components/i18n/LocaleLink";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ProcessAutomationMotion } from "@/components/pages/ProcessAutomationMotion";
import { ServiceFaq } from "@/components/services/ServiceFaq";
import styles from "@/components/pages/ProcessAutomationPage.module.css";
import { factorySpanishDetails } from "@/components/projects/projectDetails";
import { localPresence } from "@/content/local-presence";
import { routes } from "@/lib/i18n/routes";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  routes.castelldefels.es,
  `${localPresence.linkText} | Automatizza`,
  "Automatización de procesos, software a medida e inteligencia artificial para empresas de Castelldefels y el Baix Llobregat. Soluciones adaptadas a procesos reales.",
);

const services = [
  {
    title: "Automatización de procesos",
    text: "Conectamos formularios, CRM y otras herramientas para evitar que tu equipo tenga que copiar datos, enviar avisos o preparar documentos a mano.",
    path: routes["process-automation"].es,
  },
  {
    title: "Software a medida",
    text: "Desarrollamos aplicaciones web y móviles adaptadas a tu forma de trabajar, desde un sistema de reservas hasta un CRM o una herramienta de gestión interna.",
    path: routes["bespoke-software"].es,
  },
  {
    title: "Inteligencia artificial aplicada",
    text: "Usamos IA para interpretar documentos, clasificar información o responder consultas cuando aporta valor. Si una regla sencilla resuelve el problema, usamos esa regla.",
    path: routes["artificial-intelligence"].es,
  },
];

const questions = [
  ["¿Qué procesos puede automatizar una empresa?", "Se pueden automatizar tareas como registrar solicitudes, trasladar datos entre programas, generar documentos o enviar avisos. Primero revisamos el proceso para identificar qué pasos conviene simplificar."],
  ["¿Trabajáis con empresas de Castelldefels?", "Sí. Trabajamos desde Castelldefels con empresas de la zona y de otras ubicaciones. Podemos combinar reuniones presenciales con desarrollo y seguimiento remoto."],
  ["¿Es necesario cambiar los programas que ya utiliza la empresa?", "En muchos casos podemos conectar las herramientas existentes para evitar introducir datos varias veces o realizar pasos manualmente. Revisamos qué integraciones admite cada programa."],
  ["¿Cuándo compensa desarrollar software a medida?", "Cuando un proceso importante requiere demasiados pasos manuales o queda repartido entre varios programas. Antes de desarrollar una aplicación, valoramos si alguna herramienta existente puede cubrir la necesidad."],
] as const;

export default function CastelldefelsPage() {
  const rootId = "castelldefels-content";

  return <>
    <Header redesign homeLinks />
    <ProcessAutomationMotion rootId={rootId} />
    <main id={rootId} className={styles.page}>
      <section className={styles.hero} aria-labelledby="castelldefels-title">
        <Container className={`editorial-container ${styles.heroGrid}`} data-service-reveal>
          <h1 id="castelldefels-title">Automatización y software a medida para empresas en Castelldefels</h1>
          <div className={styles.copy}>
            <p>Desde Castelldefels ayudamos a pequeñas y medianas empresas a simplificar procesos, reducir tareas manuales y conectar las herramientas con las que ya trabajan.</p>
            <p>Primero entendemos cómo trabaja tu equipo. A partir de ahí elegimos la tecnología que mejor resuelve el problema.</p>
          </div>
        </Container>
      </section>

      <section className={styles.section} aria-labelledby="local-services-title">
        <Container className="editorial-container" data-service-reveal>
          <h2 id="local-services-title">Cómo podemos ayudarte</h2>
          <ul className={styles.examples}>
            {services.map(({ title, text, path }) => <li key={path}>
              <h3><Link className={styles.textLink} href={path}>{title}</Link></h3>
              <p>{text}</p>
            </li>)}
          </ul>
        </Container>
      </section>

      <section className={styles.case} aria-labelledby="local-project-title">
        <Container className={`editorial-container ${styles.caseInner}`} data-service-reveal>
          <Image className={styles.casePhoto} src={factorySpanishDetails.seoImage} alt="Sala de reuniones de La Factory Coworking" width={480} height={360} sizes="(max-width: 600px) 90vw, 360px" />
          <div className={styles.copy}>
            <h2 id="local-project-title">Un proyecto desarrollado en Castelldefels</h2>
            <h3>{factorySpanishDetails.client}</h3>
            <p>Desarrollamos una aplicación web a medida que centraliza las reservas de salas, los usuarios, los calendarios y los servicios del coworking.</p>
            <Link className={styles.textLink} href={routes["la-factory-coworking"].es}>Ver proyecto <span aria-hidden="true">→</span></Link>
          </div>
        </Container>
      </section>

      <section className={styles.section} aria-labelledby="local-area-title">
        <Container className={`editorial-container ${styles.split}`} data-service-reveal>
          <h2 id="local-area-title">Desde Castelldefels, para empresas de dentro y fuera de Barcelona</h2>
          <p>Trabajamos desde La Factory Coworking con empresas de Castelldefels, el Baix Llobregat y otras ubicaciones. Según cómo trabaje tu equipo, podemos reunirnos en persona o llevar el proyecto en remoto.</p>
        </Container>
      </section>

      <ServiceFaq title="Preguntas frecuentes" questions={questions} />

      <section className={styles.closing} aria-labelledby="local-contact-title">
        <Container className={`editorial-container ${styles.split}`} data-service-reveal>
          <h2 id="local-contact-title">¿Hay algún proceso de tu empresa que podría funcionar mejor?</h2>
          <div className={styles.copy}>
            <p>Cuéntanos cómo trabajáis ahora y qué te gustaría mejorar. Analizamos el proceso y valoramos qué solución puede aportar más valor.</p>
            <Link className={`button ${styles.button} ${styles.contactButton}`} href={routes.contact.es}>Hablemos de tu proyecto <span aria-hidden="true">→</span></Link>
          </div>
        </Container>
      </section>
    </main>
    <div className="closing-block"><Footer homeLinks /></div>
  </>;
}
