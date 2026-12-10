import Image from "next/image";
import Link from "@/components/i18n/LocaleLink";
import { Container } from "@/components/layout/Container";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ServiceFaq } from "@/components/services/ServiceFaq";
import { ProcessAutomationMotion } from "./ProcessAutomationMotion";
import styles from "./ProcessAutomationPage.module.css";
import local from "./CastelldefelsPage.module.css";
import { PageStructuredData } from "@/components/seo/PageStructuredData";

const services = [
  {
    title: "Automatización de procesos",
    text: "Automatizamos tareas repetitivas y conectamos procesos que hoy dependen de correos, hojas de cálculo, introducción manual de datos o herramientas que funcionan por separado.",
    examples: "Formularios y CRM, correos y seguimientos, documentos y facturas, presupuestos, avisos y tareas e integraciones entre aplicaciones.",
    path: "/servicios/automatizacion-de-procesos",
  },
  {
    title: "Software a medida",
    text: "Cuando las herramientas estándar no encajan con la forma de trabajar de una empresa, desarrollamos aplicaciones y sistemas adaptados a sus procesos.",
    examples: "Aplicaciones internas, CRM, plataformas de gestión, reservas, herramientas administrativas y aplicaciones web y móviles.",
    path: "/servicios/software-a-medida",
  },
  {
    title: "Inteligencia artificial aplicada",
    text: "Aplicamos inteligencia artificial cuando aporta una ventaja real: interpretar documentos, clasificar información, facilitar consultas o trabajar con información menos estructurada.",
    examples: "No utilizamos inteligencia artificial cuando una regla sencilla resuelve mejor el problema.",
    path: "/servicios/inteligencia-artificial-para-empresas",
  },
] as const;

const questions = [
  ["¿Qué procesos puede automatizar una empresa?", "Se pueden automatizar muchas tareas administrativas y operativas: registro de solicitudes, traslado de información entre herramientas, generación de documentos, seguimiento comercial, gestión de correos, clasificación de información o avisos internos. Antes de automatizar analizamos el proceso para determinar qué parte merece realmente la pena simplificar."],
  ["¿Trabajáis con empresas de Castelldefels?", "Sí. Automatizza opera desde Castelldefels y trabaja con empresas tanto de la zona como de otras ubicaciones. Podemos combinar reuniones presenciales con desarrollo y seguimiento remoto."],
  ["¿Es necesario cambiar los programas que ya utiliza la empresa?", "No necesariamente. En muchos proyectos el objetivo es precisamente conectar las herramientas existentes para evitar introducir datos varias veces o realizar manualmente pasos que podrían avanzar de forma automática."],
  ["¿Cuándo compensa desarrollar software a medida?", "Tiene sentido cuando un proceso importante no encaja bien en las herramientas estándar, cuando existen demasiados pasos manuales o cuando varias aplicaciones separadas dificultan la gestión. Antes de desarrollar una solución analizamos si realmente es necesaria."],
] as const;

export default function CastelldefelsPage() {
  return <>
    <PageStructuredData path="/castelldefels" name="Automatización y software a medida en Castelldefels" />
    <Header redesign homeLinks />
    <ProcessAutomationMotion rootId="castelldefels-content" />
    <main id="castelldefels-content" className={styles.page}>
      <section className={styles.hero} aria-labelledby="local-title">
        <Container className="editorial-container">
          <p className={styles.eyebrow}>AUTOMATIZZA / CASTELLDEFELS</p>
          <div className={styles.heroGrid} data-service-reveal>
            <h1 id="local-title">Automatización y software a medida para empresas en Castelldefels</h1>
            <div className={styles.copy}>
              <p>Desde Castelldefels ayudamos a pequeñas y medianas empresas a simplificar procesos, reducir tareas manuales y conectar mejor las herramientas con las que ya trabajan.</p>
              <p>Desarrollamos automatizaciones, software a medida y soluciones de inteligencia artificial partiendo siempre de una necesidad concreta del negocio. Primero entendemos el proceso y después elegimos la tecnología adecuada.</p>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.section} aria-labelledby="local-services-title">
        <Container className="editorial-container">
          <h2 id="local-services-title" data-service-reveal>Soluciones adaptadas a cómo trabaja tu empresa</h2>
          <div className={local.services}>
            {services.map(service => <article key={service.path} className={local.service} data-service-reveal>
              <h3><Link href={service.path}>{service.title}</Link></h3>
              <div className={styles.copy}><p>{service.text}</p><p>{service.examples}</p></div>
            </article>)}
          </div>
        </Container>
      </section>

      <section className={styles.case} aria-labelledby="local-project-title">
        <Container className="editorial-container">
          <div className={styles.caseInner} data-service-reveal>
            <figure className={styles.caseFigure}>
              <Image className={styles.casePhoto} src="/projects/la-factory/meeting-room.jpg" width={480} height={360} sizes="(max-width: 600px) 90vw, 360px" alt="Sala de reuniones de La Factory Coworking Castelldefels" />
            </figure>
            <div className={styles.copy}>
              <h2 id="local-project-title">Un proyecto desarrollado en Castelldefels</h2>
              <h3>La Factory Coworking Castelldefels</h3>
              <p>Desarrollamos para La Factory Coworking una aplicación web a medida que centraliza reservas de salas, usuarios, calendarios y servicios del espacio.</p>
              <Link className={styles.textLink} href="/proyectos/la-factory-coworking">Ver proyecto<span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.section} aria-labelledby="local-area-title">
        <Container className={`editorial-container ${styles.split}`} data-service-reveal>
          <h2 id="local-area-title">Desde Castelldefels, para empresas de dentro y fuera de Barcelona</h2>
          <div className={styles.copy}>
            <p>Trabajamos desde Castelldefels con empresas del Baix Llobregat, Barcelona y de otras ubicaciones y sectores. Prestamos servicios sin establecimiento abierto al público.</p>
            <p>Podemos desarrollar proyectos de forma presencial o remota según las necesidades de cada empresa.</p>
          </div>
        </Container>
      </section>

      <ServiceFaq title="Antes de empezar" questions={questions} />

      <section className={styles.closing} aria-labelledby="local-contact-title">
        <Container className={`editorial-container ${styles.split}`} data-service-reveal>
          <h2 id="local-contact-title">¿Hay algún proceso de tu empresa que podría funcionar mejor?</h2>
          <div className={styles.copy}>
            <p>Cuéntanos cómo trabajáis ahora y qué te gustaría mejorar. Analizamos el proceso y valoramos qué solución puede aportar más valor.</p>
            <Link className={`button ${styles.button} ${styles.contactButton}`} href="/contacto">Hablemos de tu proyecto<span aria-hidden="true">→</span></Link>
          </div>
        </Container>
      </section>
    </main>
    <div className="closing-block"><Footer homeLinks /></div>
  </>;
}
