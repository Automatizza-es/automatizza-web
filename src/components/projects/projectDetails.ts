import { localPresence } from "@/content/local-presence";

const factoryProject = {
  slug: "la-factory-coworking",
  client: "La Factory Coworking",
  seo: {
    title: "La Factory Coworking | App de reservas de salas | Automatizza",
    description: "Aplicación web para La Factory Coworking que reúne reservas de salas, usuarios y servicios para simplificar la gestión diaria del espacio.",
  },
  category: "Webapp de coworking",
  title: "Un espacio compartido. Una gestión mucho más sencilla.",
  introduction: "Una aplicación web que reúne reservas, usuarios y servicios del coworking en una experiencia digital sencilla.",
  tags: ["Aplicación web", "Reservas", "Experiencia de usuario"],
  challengeTitle: "Un espacio compartido, muchas tareas por coordinar.",
  challenge: "Facilitar la organización diaria de un espacio de coworking y reducir la dispersión de tareas administrativas.",
  solution: "Un entorno propio para gestionar reservas, miembros, calendarios y distintos servicios del espacio.",
  focus: "La experiencia del espacio, también en digital.",
  features: [
    { label: "01 / Calendario y reservas", title: "Encontrar una sala. Reservar un momento.", text: "Consultar el calendario, elegir una sala y confirmar una reserva desde el móvil." },
    { label: "02 / El espacio personal", title: "Una experiencia común, en cualquier pantalla.", text: "La información del coworker y sus reservas, reunidas en un espacio personal accesible desde el ordenador y el móvil." },
  ],
  video: "/videos/details/factory-app-recorrido.mp4",
  poster: "/projects/details/factory-app-recorrido.jpg",
  videoCaption: "",
  visualNote: "Interfaces web y móvil · Datos de ejemplo.",
  seoImage: "/projects/la-factory/meeting-room.jpg",
} as const;

export const projectDetails = [
  {
    slug: "silos-spain",
    client: "Silos Spain",
    seo: {
      title: "Silos Spain | CRM y gestión comercial a medida | Automatizza",
      description: "Una plataforma a medida para centralizar solicitudes, oportunidades y presupuestos de Silos Spain, conectando su gestión comercial y reduciendo tareas manuales.",
    },
    category: "Plataforma empresarial",
    title: "De procesos dispersos a una gestión conectada.",
    introduction: "Una plataforma diseñada para centralizar la gestión comercial, simplificar el trabajo diario y conectar procesos que antes funcionaban por separado.",
    tags: ["Software a medida", "CRM", "Automatización"],
    challengeTitle: "La información comercial, repartida entre distintas herramientas.",
    challenge: "Información comercial dispersa, tareas manuales y herramientas independientes.",
    solution: "Un ecosistema empresarial modular con el CRM como núcleo, que permite integrar progresivamente procesos comerciales y administrativos.",
    focus: "Un núcleo común. Un sistema que puede crecer.",
    features: [
      { label: "01 / Gestión comercial", title: "Todo el ciclo comercial, a la vista.", text: "Solicitudes, contactos, oportunidades y presupuestos comparten un mismo entorno. El dashboard ayuda a situar cada proceso y su siguiente paso." },
      { label: "02 / Un entorno modular", title: "Conectar el trabajo, paso a paso.", text: "El CRM es el punto de partida para incorporar procesos administrativos, automatizaciones e IA allí donde aporten valor. Los nuevos módulos e integraciones se incorporan progresivamente." },
    ],
    video: "/videos/details/silos-crm.mp4",
    poster: "/projects/details/silos-crm.jpg",
    videoCaption: "Datos de demostración",
    visualNote: "Representación del CRM con datos ficticios de demostración.",
    seoImage: "/projects/details/silos-crm.jpg",
  },
  {
    slug: "apc",
    client: "APC Europe",
    seo: {
      title: "APC Europe | App para logística y recogidas | Automatizza",
      description: "Aplicación web para APC Europe que permite registrar recogidas y viajes desde el móvil y centralizar la información de sus operaciones de transporte.",
    },
    category: "Aplicación de operaciones",
    title: "Cada recogida registrada. Cada viaje bajo control.",
    introduction: "Una aplicación web diseñada para simplificar el trabajo de los conductores y centralizar la información de las operaciones de transporte y recogida de materia prima.",
    tags: ["Aplicación web", "Logística", "Experiencia móvil"],
    challengeTitle: "Cada ruta genera información que hay que organizar.",
    challenge: "Organizar los datos generados durante los viajes, las recogidas y las descargas, facilitando su registro y consulta.",
    solution: "Digitalización de viajes, recogidas, descargas, documentación y controles operativos desde una aplicación adaptada al móvil.",
    focus: "Diseñada para quien está en ruta.",
    features: [
      { label: "01 / Desde el móvil", title: "Registrar una recogida, desde donde sucede.", text: "Compartimentos, kilos y datos de calidad se reúnen en un registro pensado para el conductor. Una interfaz centrada en la tarea, en el lugar de trabajo." },
      { label: "02 / Visión operativa", title: "Del registro al conjunto del viaje.", text: "Recogidas, descargas y documentación forman parte de una misma operación. Toda la información, organizada para facilitar su consulta y seguimiento." },
    ],
    video: "/videos/details/apc-app-recorrido.mp4",
    poster: "/projects/details/apc-app-recorrido.jpg",
    videoCaption: "",
    visualNote: "Representación de la interfaz móvil con datos ficticios de demostración.",
    seoImage: "/projects/apc/hero.jpg",
  },
  factoryProject,
] as const;

export type ProjectDetail = (typeof projectDetails)[number] | typeof factorySpanishDetails;

export function findProject(slug: string, spanishDetails = false): ProjectDetail | undefined {
  if (spanishDetails && slug === factorySpanishDetails.slug) return factorySpanishDetails;
  return projectDetails.find((project) => project.slug === slug);
}

export const factorySpanishDetails = {
  ...factoryProject,
  client: localPresence.name,
  seo: {
    title: "La Factory Coworking Castelldefels | App de reservas a medida | Automatizza",
    description: "Aplicación web a medida para La Factory Coworking Castelldefels que centraliza reservas de salas, usuarios, calendarios y servicios para simplificar la gestión diaria del coworking.",
  },
  introduction: "La Factory Coworking es un espacio de coworking situado en Castelldefels. Desarrollamos una aplicación web a medida para centralizar la gestión de reservas, usuarios y servicios y reducir tareas administrativas del día a día.",
  solution: "El proyecto combina software a medida y automatización de procesos para gestionar las salas, los calendarios y los servicios del espacio desde un único entorno.",
};
