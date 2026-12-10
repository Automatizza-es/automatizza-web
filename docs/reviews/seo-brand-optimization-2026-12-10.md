# Implementación SEO de marca de Automatizza

Fecha: 10 de diciembre de 2026. Rama: `feature/seo-brand-optimization`.
Base: `c4bbb2a` de `main`. Cambios locales para revisión, sin push, fusión ni despliegue.

## Resultado y alcance

La web comparte una identidad comercial coherente: `Automatizza`, razón social en `legalName`, dominio oficial `https://automatizza.es` e identificadores estables `/#website`, `/#organization`, `/#brand` y `/#logo`. Las cuatro portadas comparten el mismo grafo. Los artículos y servicios reutilizan esa organización como publisher y provider.

Se han incorporado los perfiles oficiales de LinkedIn y Google facilitados o confirmados por la titular tanto en `sameAs` como en enlaces visibles del pie. El enlace corto de Google redirige a la ficha «Automatizza»; el panel público consultado enlaza a automatizza.es y no muestra calle ni número. No se ha modificado la ficha.

La intervención conserva la identidad visual, el archivo histórico, sus fechas y URLs, todos los idiomas, las redirecciones de migración y la condición `VERCEL_ENV === "production"`. No se añaden LocalBusiness, reseñas, teléfonos, experiencia, equipo o credenciales no confirmados.

Estos cambios refuerzan señales de marca y corrigen problemas técnicos. Su efecto sobre posiciones requiere un despliegue aprobado y nuevos datos de Google; no se atribuye una mejora de ranking a cambios que todavía son locales.

## Comparativa antes y después

| Área | Antes | Después y motivo |
|---|---|---|
| Organization y publisher | El mismo identificador recibía el nombre de la sociedad en portada y el comercial en artículos | Nombre Automatizza y razón social separada; misma función de identidad para evitar divergencias |
| Nombre alternativo | Sin asociación explícita en este campo | `alternateName: automatizza.es`, manteniendo Automatizza como nombre preferido |
| Perfiles | LinkedIn solo en Brand; sin enlaces visibles en el pie | LinkedIn y Google en Organization y Brand; enlaces visibles a ambos |
| Sobre Automatizza | Presentación general de la actividad | Relación real entre marca, sociedad y dominio, traducida a los cuatro idiomas; enlaces a servicios |
| Direcciones comerciales | Domicilio social en JSON-LD y La Factory como ubicación operativa | Sin calle, número, código postal ni sede de cliente en marcado, contacto o página local |
| Imágenes del blog | Bloqueadas por `/api/` | Excepción de rastreo para `/api/blog-images/`; resto de API y variantes `review` restringidos |
| Categorías inexistentes | 200 con contenido vacío | 404 real antes de generar metadatos o contenido |
| Paginación inválida | 200 con contenido de otra página | 308 a la página normalizada, conservando parámetros de atribución |
| Robots en 404 | `noindex` de Next junto a `index, follow` heredado | El layout no hereda index en producción; las páginas válidas conservan su directiva explícita |
| Open Graph | Sin imagen corporativa en las páginas principales | PNG estático de 1200 × 630 generado con el logo existente; imágenes propias de proyectos y artículos preservadas |
| Service y BreadcrumbList | Ausentes | Service en los tres servicios y cuatro idiomas; breadcrumbs en servicios, proyectos, página local y artículos |
| Descripciones históricas | Dos artículos compartían descripción | Descripciones distintas y fieles a sus recopilaciones y fechas originales |
| Enlazado | Conexiones parciales entre casos y servicios | Etiquetas pertinentes de proyectos enlazadas al servicio; software y automatización enlazan al artículo publicado de CRM, que ya devuelve enlaces a ambos servicios |

## Inventario de direcciones y decisión aplicada

La titular autorizó ocultar ambas direcciones postales en contenidos comerciales y datos estructurados, mantener los textos legales intactos y no presentar a La Factory como sede. Se conserva Castelldefels y Barcelona como geografía general y zona de servicio.

| Ubicación | Fuente o publicación | Tratamiento |
|---|---|---|
| Domicilio de Córdoba | `src/lib/structured-data.ts`, grafo de las cuatro portadas | Eliminado del marcado |
| Domicilio de Córdoba | `src/content/privacy.ts`, `src/lib/i18n/legalMessages.ts` | Intactos; fuente de información legal, no comercial |
| Domicilio de Córdoba | `LegalNoticePage.tsx` y `PrivacyPage.tsx`; aviso legal y privacidad en ES, EN, FR y PT | Intactos, incluida la dirección social publicada en esas ocho páginas |
| Ubicación de La Factory | `src/lib/structured-data.ts`, `Organization.location` en las cuatro portadas | Eliminada; el cliente no se identifica como sede |
| Ubicación de La Factory | `src/components/pages/ContactPage.tsx`, `/contacto` | Sustituida por Castelldefels, Barcelona y servicio sin establecimiento abierto al público |
| Ubicación de La Factory | `src/components/pages/CastelldefelsPage.tsx`, `/castelldefels` | Sustituida por ubicación general y zona de prestación |
| Direcciones exigidas por pruebas anteriores | `tests/structured-data.test.mjs` | Sustituidas por pruebas de ausencia de direcciones y conservación separada de datos legales |
| Referencias documentales anteriores | `docs/contact-form.md`, `docs/legal-readiness.md`, `docs/seo/2026-10-23-technical-consolidation.md`, `docs/reviews/seo-local-castelldefels.md` | Documentación interna histórica, sin reescribir; sus referencias a sede operativa quedan sustituidas por la decisión documentada aquí |

Las referencias a La Factory como proyecto real se conservan. Las menciones a Córdoba sobre registro mercantil o infraestructura del proveedor no son la publicación de una sede comercial. Ningún texto legal ha sido editado. La dirección social sigue accesible en los textos legales por decisión expresa de la titular.

## Portada española y portada inglesa

La evidencia de Search Console de esta auditoría muestra una portada española indexada y canonical correcta, pero sin filas recientes para la consulta exacta de marca en 28 días; `/en` aparece con pocas impresiones. Esto no demuestra una selección errónea de canonical ni una canibalización.

La revisión del código y las pruebas HTTP confirman:

- HTML inicial con `lang="es"` para `/`, incluso con preferencias de idioma francesas y cookie de idioma.
- Canonical propio de cada idioma, enlaces hreflang recíprocos y `x-default` hacia la portada española.
- Logotipo, marca y navegación interna enlazan a la portada del idioma correspondiente.
- Un único WebSite y Organization para el dominio; sus IDs no dependen del idioma ni del host de preview.

No se cambia esa lógica ni se canonicaliza el inglés hacia el español. Se refuerzan las señales corporativas compartidas y se mantienen las cuatro versiones indexables. La hipótesis de reconocimiento de marca débil sigue siendo compatible con el escaso volumen y los cero enlaces externos reportados; no está demostrada una causa algorítmica única.

## Validación técnica

Entorno: Node **24.22.3**, conforme a la política existente del proyecto. Todas las órdenes se ejecutaron localmente, sin mensajes del formulario ni despliegues. Las pruebas SEO y de publicación usan copias temporales aisladas.

| Comprobación | Resultado |
|---|---|
| `npm run test:contact` | 25 pruebas, correctas |
| `npm run test:analytics` | 39 pruebas, correctas |
| `npm run test:i18n` | 14 pruebas, correctas |
| `npm run test:security` | 9 pruebas, correctas |
| `npm run test:runtime` | 4 pruebas, correctas |
| `npm run test:structured-data` | 8 pruebas, correctas |
| `npm run test:blog` | 13 pruebas, correctas |
| `node --test tests/ai-conversation.test.mjs tests/service-motion.test.mjs` | 10 pruebas, correctas |
| `npm run test:seo` | 218 escenarios contabilizados, correctos, con builds de producción y preview |
| `npm run test:blog:publication` | Publicación aislada correcta; borradores, revisión y archivos privados siguen sin publicarse |
| `VERCEL_ENV=production ANALYTICS_ENABLED=false CONTACT_FORM_ENABLED=false npm run build` | Build de producción correcto; las dos últimas variables se limitan al proceso local de validación |
| `npm run lint` | Sin errores ni avisos de ESLint |
| `git diff --check` | Correcto |

Las comprobaciones HTTP incluyen las 37 páginas comerciales en sus idiomas, sitemap con las 202 URLs actuales, indexabilidad de todos los artículos públicos, canonicals, hreflang, títulos, descripciones, cabeceras, hosts alternativos, enlaces internos y restricciones de preview. El sitemap sigue sin incluir páginas legales, borradores ni redirecciones.

Las regresiones nuevas cubren categorías inexistentes y parámetros repetidos, números de página inválidos, redirecciones con atribución, 404 sin index contradictorio, permisos de imágenes públicas frente a API y review, PNG Open Graph y sus dimensiones, identidad de publisher/provider, referencias y orden de breadcrumbs, traducciones corporativas, ausencia de direcciones comerciales y descripciones únicas de artículos.

La validación de JSON-LD es local: parseo del HTML generado, tipos, IDs, propiedades relevantes, destinos y coherencia entre páginas. Rich Results Test sobre la versión desplegada queda para después de la aprobación; no se ha enviado el marcado a un validador externo.

El entorno emite avisos informativos de detección de módulos de Node y de un lockfile externo al repositorio ignorado por Next. No producen fallos y no se cambia la configuración del proyecto para silenciarlos.

## Revisión visual

Revisión en Chrome sobre el build local, con escritorio de 1470 px y móvil de 390 × 844 px. Se comprobaron las cuatro portadas, contacto, página local, software, automatización, proyecto APC y artículo de CRM. Las mediciones de las páginas móviles comprobadas no muestran desbordamiento horizontal. No se detectaron errores de consola propios en las vistas consultadas. En el enlace añadido sobre fondo oscuro se verificó contraste claro y se corrigió su color manteniendo el estilo existente.

El formulario se desactivó únicamente en el proceso local de validación para evitar envíos; su lógica y configuración de producción no se han modificado.

Capturas:

- [Portada en escritorio](seo-brand-optimization-2026-12-10/portada-escritorio.jpg).
- [Portada en móvil](seo-brand-optimization-2026-12-10/portada-movil.jpg).
- [Portada francesa](seo-brand-optimization-2026-12-10/portada-fr-escritorio.jpg).
- [Portada portuguesa en móvil](seo-brand-optimization-2026-12-10/portada-pt-movil.jpg).
- [Contacto sin dirección postal](seo-brand-optimization-2026-12-10/contacto-movil.jpg).
- [Página local](seo-brand-optimization-2026-12-10/castelldefels-movil.jpg).
- [Software y enlace al artículo](seo-brand-optimization-2026-12-10/software-escritorio.jpg).
- [Automatización y caso real](seo-brand-optimization-2026-12-10/automatizacion-escritorio.jpg).
- [Proyecto APC](seo-brand-optimization-2026-12-10/proyecto-escritorio.jpg).
- [Tarjeta Open Graph](seo-brand-optimization-2026-12-10/open-graph.jpg).

## Archivos de implementación

| Archivos | Justificación |
|---|---|
| `src/lib/brand.ts` | Nombre comercial, nombre alternativo y perfiles oficiales compartidos |
| `src/lib/structured-data.ts` | Identidad única, retirada de direcciones, funciones de Service y BreadcrumbList |
| `src/lib/blog/metadata.ts` | Publisher coherente con la organización |
| `src/components/seo/PageStructuredData.tsx` | Marcado específico reutilizable de páginas y servicios |
| `src/lib/seo.ts` | Imagen corporativa y robots explícitos de páginas válidas |
| `src/components/layout/SiteDocument.tsx` | Evitar herencia indexable en páginas desconocidas |
| `src/app/opengraph-image/route.tsx` | PNG generado estáticamente con los activos existentes |
| `src/app/robots.ts` | Excepción limitada para imágenes públicas |
| `src/lib/blog/pagination.ts` | Validación y normalización de consultas de listados |
| `src/app/(spanish)/blog/[[...path]]/page.tsx` | Misma validación antes de metadatos y renderizado |
| `src/components/blog/Blog.tsx` | Breadcrumbs de artículos publicados, sin añadirlos a revisión |
| `src/components/home/AboutSection.tsx` | Identidad corporativa real y enlaces localizados a servicios |
| `src/components/pages/HomePage.tsx` | Razón social existente transmitida a la sección corporativa |
| `src/lib/i18n/brandMessages.ts`, `src/lib/i18n/messages.ts` | Traducciones EN, FR y PT del nuevo contenido |
| `src/components/layout/Footer.tsx` | Enlaces visibles oficiales |
| `src/components/pages/ContactPage.tsx` | Ubicación general sin sede de cliente ni dirección |
| `src/components/pages/CastelldefelsPage.tsx` | Geografía general, sin dirección ni sede de cliente; breadcrumbs |
| `src/components/pages/SoftwareServicePage.tsx` | Service y enlace al artículo de CRM |
| `src/components/pages/ProcessAutomationPage.tsx` | Service y enlace al artículo de CRM |
| `src/components/pages/AiServicePage.tsx` | Service y breadcrumbs en sus cuatro idiomas |
| `src/components/pages/ProcessAutomationPage.module.css` | Contraste del enlace añadido sobre fondo oscuro |
| `src/components/projects/ProjectDetailPage.tsx` | Etiquetas pertinentes enlazadas al servicio de software |
| `src/app/(spanish)/proyectos/[slug]/page.tsx`, `src/app/(international)/[locale]/[[...slug]]/page.tsx` | Breadcrumbs de proyectos en todos sus idiomas |
| `content/blog/historico/31-libros-guias-y-manuales-gratuitos.md`, `content/blog/historico/44-libros-guias-y-manuales-gratuitos-sobre-marketing-y-medios-sociales.md` | Solo descripciones; sin cambios de fechas, publicación, cuerpo ni URLs |
| `scripts/test-seo.mjs`, `tests/blog.test.mjs`, `tests/i18n.test.mjs`, `tests/structured-data.test.mjs` | Regresiones técnicas, de identidad, privacidad e idiomas |
| Este informe y su carpeta de capturas | Evidencias y decisiones para revisión |

No hay cambios en `next.config.ts`, `src/lib/i18n/routes.ts`, `src/app/sitemap.ts`, textos legales, datos legales compartidos, variables de producción ni configuración de migración. El archivo previo no seguido `docs/.Rhistory` se conserva sin incorporar al trabajo.

## Decisiones y acciones posteriores

Pendiente: revisión de esta rama y autorización de fusión y despliegue. Las decisiones de privacidad y el enlace de Google ya han sido confirmados y aplicados; no queda una aprobación adicional pendiente para esas correcciones.

Las consultas reales «programacion a medida» y «programación a medida» acumulan 201 impresiones sin clics en el periodo auditado, con posiciones bajas. La página actual ya explica el desarrollo, alcance, integraciones, costes, propiedad y casos reales. Se mantiene su título y estructura en vez de añadir sinónimos repetidos. Una siguiente mejora editorial debería aportar ejemplos de requisitos de un cliente, criterios para elegir software estándar o a medida y resultados verificables de proyectos, cuando la titular pueda confirmar esos datos. No se crean nuevas páginas locales ni páginas redundantes para cada variante de consulta.

Después de un despliegue expresamente aprobado:

1. Comprobar la respuesta real de portada, servicios, Castelldefels, imágenes, robots y sitemap; validar los datos estructurados públicos.
2. Revisar la lectura del sitemap y la inspección de la portada española y la página local; solicitar el rastreo de las páginas prioritarias según la autorización prevista.
3. Medir «automatizza» y variantes inequívocas por España, dispositivo y página en periodos equivalentes; distinguir portada española, inglesa y páginas interiores.
4. Mantener el dominio y nombre coherentes en LinkedIn y Perfil de Empresa, con dirección oculta y sin identificar La Factory como sede. No cambiar esas cuentas desde esta rama.
5. Conseguir referencias naturales de clientes o colaboradores que puedan confirmar públicamente el trabajo. No comprar enlaces ni generar reseñas artificiales.
6. Revisar mjlopezz.com cuando exista acceso a su propiedad para completar el seguimiento de la migración. Mantener el histórico y las redirecciones existentes.

La ausencia de enlaces externos en Search Console es una señal de contexto, no una prueba de inexistencia absoluta de referencias. La falta de datos de Core Web Vitals sigue sin permitir afirmar que las métricas de campo sean buenas o malas.

## Integración y producción — 10 de diciembre de 2026

La titular autorizó integrar PR #18 con head `ed3b41ad06df8da2b31bf807c9b31b31c87a52ff`. Se comprobaron Vercel success y Vercel Preview Comments completed/success; no existían workflows de GitHub Actions asociados. Main remoto seguía en `c4bbb2add0d5089b2609372bc327f32678b8aa16`, y GitHub confirmó ausencia de conflictos.

- PR: https://github.com/Automatizza-es/automatizza-web/pull/18 (fusionado mediante merge, sin reescribir historial).
- Commit final: `cca570f028da07ef1273875a98f1320b75e56d50`.
- Vercel Production: despliegue `8437661197`, asociado al commit final; estado success.
- Panel Vercel: https://vercel.com/mjlopezzs-projects/automatizza-web/2bmeXsQeR9cozWjmJDBSk4jxYoue .
- Las nuevas pruebas de navegador permanecen integradas. `docs/.Rhistory` no se incluyó.

### Comprobaciones de producción realizadas

Lectura de las 202 URLs del sitemap: todas responden 200, canonical propio, un H1 y sin directivas noindex. Hreflang apunta a URLs publicadas y se verificó reciprocidad. Las cuatro portadas mantienen su atributo lang y el grafo Organization/Brand/WebSite con nombre Automatizza, razón social y @id coherentes. Se revisó ausencia de streetAddress/postalCode/PostalAddress en JSON-LD y de las direcciones identificadas en las 37 páginas comerciales. Castelldefels se comprobó también visualmente en Chrome, perfil Automatizza.

Imagen pública del blog: 200. Open Graph: PNG 1200×630. Revisión privada, recurso de imagen inexistente, categoría inexistente y acceso al informe desde la web pública: 404. Los 13 textos legales comparados por hash de texto visible antes/después coinciden exactamente.

La configuración pública de analytics sigue en enabled=true, preview=false, tagAssistant=false, con G-1Y94M3HZRB y GTM-59RBDRPH. El formulario informa enabled=true, testMode=false, privacyReady=true y conserva policyVersion. Los módulos de analytics/contacto/consentimiento y next.config.ts no difieren respecto a la base aprobada. No se enviaron formularios ni se cambiaron variables de Vercel.

El rastreo inicial conservado en `/tmp/automatizza-production-validation.json` devuelve 25 alertas de comprobación, que NO se borraron: 24 exigen enlaces sociales en los 12 proyectos (dos enlaces por proyecto), y una procede de urllib.robotparser. La revisión del código muestra que los proyectos conservan su pie propio anterior, sin esos enlaces; los enlaces oficiales están en las páginas con Footer compartido (portadas, servicios, contacto y Castelldefels). Esto no constituye una eliminación de enlaces por el despliegue. Google aplica la regla de robots más específica: /api/ está restringida, /api/blog-images/ permitida y las variantes con review restringidas; urllib.robotparser aplica una evaluación que no representa esa prioridad. Fuente: https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec . No se presenta la ejecución inicial como una batería completamente verde.

La revisión automática rechazó modificar el validador para omitir esas alertas por riesgo de ocultar incidencias. Se conservó su salida y se documentó por separado la evidencia de alcance y de semántica. No se alteró robots.txt ni el pie de proyectos.

### Incidencia que detiene la validación

La prueba real de navegador en producción encontró un bloqueo de clic en móvil, navegando entre proyectos. El caso `project navigation commits the corresponding content` alcanzó APC y no pudo pulsar el enlace a La Factory: el banner `Preferencias de cookies` intercepta eventos de puntero. La traza registra el elemento del banner y su botón Configurar como interceptores, hasta agotar 45 segundos.

Resultados registrados antes de detener la ejecución: 22 casos correctos, un caso fallido, una omisión intencionada de menú móvil en escritorio y dos casos restantes sin validación final. Los recorridos verificados incluyen servicios, acceso directo, recargas, proyectos en escritorio, idiomas en escritorio y la transición RSC retenida. No se declara que la batería completa de producción haya pasado ni que el menú móvil esté definitivamente validado. La prueba se interrumpió por la instrucción de detener el proceso ante una incidencia relevante.

Evidencias locales (no publicadas en GitHub):

- `/tmp/automatizza-production-browser.log`.
- `/tmp/automatizza-production-browser/navigation-project-navigat-88411-s-the-corresponding-content-mobile/error-context.md`.
- Captura y trace.zip en ese mismo directorio.
- `/tmp/automatizza-production-validation.json`.

El banner de consentimiento no cambió en este PR. Las pruebas previas aisladas ejecutaban analytics deshabilitado, por lo que no cubrían este estado real con banner visible. Esto explica la diferencia de cobertura; falta comprobar el flujo después de rechazar las cookies para distinguir una precondición de prueba omitida de un problema adicional de usabilidad. No se ha modificado la aplicación ni ocultado el fallo.

### Search Console: actuaciones no realizadas

No se han solicitado indexaciones ni pruebas de URL publicada después del despliegue, ni se ha modificado la configuración. Las cinco solicitudes autorizadas (portada, Castelldefels y tres servicios) quedan pendientes hasta cerrar la validación de producción. No se han enviado solicitudes individuales para artículos históricos.

No se capturaron nuevas métricas de Search Console después del despliegue. La auditoría previa del 10 de diciembre es una referencia anterior, no una nueva línea base: últimos 28 días, 7 clics / 395 impresiones / CTR 1,8% / posición 66,2; tres meses, 26 / 484 / 5,4% / 61,1. No atribuir variaciones al despliegue hasta repetir la extracción con las mismas fechas y filtros.

### Procedimiento semanal sencillo (manual, sin programación automática)

1. Anotar fecha/hora de revisión y última fecha disponible en Search Console. Usar propiedad de dominio automatizza.es y búsqueda Web. Comparar últimos 7 días completos con los 7 anteriores, y últimos 28 con los 28 anteriores; mantener los filtros iguales.
2. Exportar clics, impresiones, CTR y posición del sitio. Repetir para consulta exacta `automatizza`, con y sin filtro España, y guardar el desglose de páginas (portadas ES/EN/FR/PT).
3. Revisar individualmente portada ES, Castelldefels y los tres servicios: métricas y consultas; agrupar aparte proyectos y blog histórico. Registrar cada URL y periodo en una tabla, sin sumar posiciones ni promediar CTR sin ponderación.
4. Inspeccionar indexación, última fecha de rastreo y canonical de esas cinco URLs. Comprobar sitemap y motivos de exclusión. Las inspecciones semanales son de lectura; no repetir solicitudes de indexación de forma rutinaria.
5. Ejecutar `NAVIGATION_BASE_URL=https://automatizza.es npx playwright test`, atendiendo al consentimiento real mediante la interfaz cuando corresponda, sin envíos del formulario. Revisar robots, sitemap, canonicals, hreflang, imágenes y JSON-LD. Conservar capturas/trazas solo en carpetas ignoradas.
6. Registrar cambios de contenido/despliegues/incidencias de la semana. Revisar cualquier caída de indexabilidad o fallo de navegación antes de efectuar nuevas acciones. Las fluctuaciones de pocos datos de marca requieren comparar varias semanas.

La siguiente decisión pendiente es resolver la condición de cookies en la validación móvil y repetir los casos pendientes. Este apéndice documenta el despliegue realizado y la parada; no autoriza cambios adicionales ni nuevas actuaciones de Search Console con la producción aún pendiente de validación completa.

## Detalle de las alertas conservadas y revisión automática

Estas alertas proceden de un script ad hoc de validación de producción, no de Google Search Console ni de Schema.org. Se conservan el código original (`seo-production-validation-2026-12-10/original-validator-source.txt`) y su salida (`original-validator-findings.json`), sin borrar ni reclasificar las alertas para obtener un resultado verde.

| Comprobación | Mensaje exacto | Causa y alcance | Impacto real y recomendación |
| --- | --- | --- | --- |
| Python HTMLParser: exigir ambos perfiles oficiales en todas las páginas comerciales | `linkedin https://automatizza.es/proyectos/silos-spain` y `maps https://automatizza.es/proyectos/silos-spain`; mismo formato para los otros dos proyectos y sus cuatro idiomas (24 mensajes en total, listados íntegros en el JSON) | El script exige enlaces sociales en cada URL comercial. Los proyectos usan un pie propio, diferente de Footer compartido, y ya carecían de estos enlaces antes del PR #18. El requisito aprobado era incorporar enlaces oficiales visibles, sin rediseñar todos los pies. Existen en las portadas, servicios, contacto y Castelldefels. | No hay enlaces oficiales rotos ni eliminados por el despliegue. La alerta señala una diferencia real respecto al criterio más amplio del script, no un fallo de navegación. Conservarla como observación de cobertura; no ampliar ahora el pie de proyectos fuera del alcance. |
| Python urllib.robotparser: comprobar que `/api/contacto` no sea rastreable | `API robots` | El parser aplica la primera regla coincidente: `Allow: /` antes de `Disallow: /api/`. Google aplica la regla coincidente más específica. El script utiliza un intérprete inadecuado para afirmar el comportamiento de Google ante estas reglas. | Para Google, `/api/` sigue restringida; `/api/blog-images/` tiene una excepción más específica y las variantes `review=` vuelven a estar restringidas. Robots no es control de acceso: las rutas privadas se comprueban también por HTTP. Conservar la alerta original y contrastar con un parser compatible con Google si se reutiliza el validador; no sustituir la prueba efectiva por una búsqueda textual ni cambiar robots para satisfacer urllib. |

Referencia de prioridad de reglas: https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec .

La acción propuesta anteriormente, y rechazada, era cambiar el criterio de enlaces para excluir los proyectos y sustituir la comprobación de urllib por buscar literalmente `Disallow: /api/`. El mensaje exacto de la revisión automática fue:

> La orden modifica la validación para ignorar enlaces oficiales ausentes en páginas de proyectos y sustituye una comprobación efectiva de robots por una mera búsqueda textual, ocultando potenciales incidencias en vez de detenerse ante ellas.

La acción no se ejecutó. No se modificaron ni robots.txt ni los pies de proyectos, ni se alteró la salida de 25 alertas. Esta documentación separa la observación original de su análisis, sin presentar ese validador como completamente satisfactorio.


## Cierre funcional del consentimiento — 10 de diciembre de 2026

La instrucción posterior de la titular autorizó comprobar explícitamente aceptación/rechazo y continuar con Search Console si la validación resultaba satisfactoria. Este apartado actualiza la parada documentada anteriormente.

La causa del fallo de navegación móvil fue una **precondición omitida en la prueba**: intentaba pulsar un enlace cubierto por el banner sin gestionar la elección. Cuatro contextos nuevos (escritorio/móvil × aceptación/rechazo) verifican el flujo real en producción. Los botones tienen nombres accesibles, están habilitados, reciben foco y se activan con Enter. Configurar abre el diálogo; analítica comienza desmarcada, Escape lo cierra y la elección se conserva tras dos cambios de proyecto y una recarga. Los botones medidos tienen al menos 44 px de ancho y 40 px de alto. Esta comprobación funcional no equivale a una auditoría WCAG completa.

Antes de la elección no se observan peticiones a GTM/GA ni cookies _ga. El rechazo no carga esos recursos. La aceptación explícita carga GTM, registra eventos de página y crea _ga. La retirada desde Configurar cookies guarda denied, recarga el documento y elimina script y cookies. Las peticiones se observan de verdad; no se simula la respuesta de Google ni se fuerza el clic. No se envían formularios ni se cambia la política.

Se adapta únicamente el test de navegación para pulsar **Rechazar cookies** mediante la interfaz de la primera visita en producción. No se inyecta consentimiento en localStorage, no se acepta implícitamente y no se modifica el banner. Las pruebas específicas conservan la cobertura de aceptación y retirada autorizadas por la titular.

Resultados definitivos sobre https://automatizza.es: **25 pruebas de navegación correctas**, una omisión intencionada del caso de menú móvil en escritorio, **4 pruebas de consentimiento correctas**, analytics 39/39, i18n 14/14, lint y TypeScript sin errores. Los archivos navigation-results.txt y consent-results.txt conservan las ejecuciones; la omisión no se contabiliza como prueba pasada. La aplicación de producción sigue en el merge cca570f, sin cambios funcionales posteriores.

Archivos del cierre: tests/navigation/navigation.spec.ts, tests/consent/consent.spec.ts, playwright.consent.config.ts, package.json (solo comando de pruebas), este informe y evidencias públicas de la carpeta seo-production-validation-2026-12-10. Las trazas/capturas con contexto de sesión de Google se conservan fuera del repositorio. docs/.Rhistory queda excluido.

Para repetir las comprobaciones:

```sh
NAVIGATION_BASE_URL=https://automatizza.es npx playwright test
npm run test:consent
```

La segunda orden realiza elecciones explícitas en sesiones sintéticas nuevas y, en los casos de aceptación, genera tráfico real de analytics. Para la auditoría semanal ordinaria basta la primera orden, que rechaza las cookies opcionales. No programar ni ejecutar recurrentemente la aceptación sin necesidad.

## Search Console: actuaciones completadas tras validar producción

Sesión autenticada: perfil Chrome Automatizza; propiedad de dominio `automatizza.es`. Las siguientes actuaciones se realizaron el 10 de diciembre de 2026, después de superar la batería de navegación y consentimiento. Cada solicitud se contabiliza únicamente tras observar «Se ha solicitado la indexación» y la incorporación a una cola de rastreo prioritaria. Esto no garantiza fecha de rastreo, indexación ni posición.

| URL | Prueba publicada (hora mostrada por Search Console) | Resultado | Solicitud |
| --- | --- | --- | --- |
| https://automatizza.es/ | 11:28 | Disponible para Google; se puede indexar | Confirmada |
| https://automatizza.es/castelldefels | 11:31 | Disponible para Google; se puede indexar. Antes de solicitarla, Google aún no reconocía la URL en el índice | Confirmada |
| https://automatizza.es/servicios/software-a-medida | 11:33 | Disponible para Google; se puede indexar; ruta de exploración válida | Confirmada |
| https://automatizza.es/servicios/automatizacion-de-procesos | 11:37 | Disponible para Google; se puede indexar | Confirmada |
| https://automatizza.es/servicios/inteligencia-artificial-para-empresas | 11:39 | Disponible para Google; se puede indexar | Confirmada |

Sitemap: `https://automatizza.es/sitemap.xml`, estado **Correcto**, enviado el 12 de noviembre, última lectura registrada el 5 de diciembre, **201 páginas descubiertas**. La web actual sirve **202 URLs**: Search Console todavía no refleja una lectura posterior al despliegue. No se reenvió ni modificó el sitemap. No se solicitó indexación de artículos históricos ni se cambió la configuración de Search Console.

Las capturas de confirmación están fuera del repositorio (`/tmp/gsc-*-request-confirmed.png`), por contener contexto de la sesión. La documentación publica únicamente los resultados de negocio autorizados.

### Línea base leída después del despliegue

Búsqueda Web, todos los países y dispositivos. Fecha de consulta: 10 de diciembre de 2026. La última fecha disponible en los gráficos sigue siendo el 7 de diciembre: **las métricas preceden al despliegue**, aunque se hayan consultado después. No medir efecto SEO de hoy a partir de estos valores.

| Alcance | Periodo efectivo | Clics | Impresiones | CTR | Posición |
| --- | --- | ---: | ---: | ---: | ---: |
| Sitio completo, selector 3 meses | 20 oct–7 dic 2026 | 26 | 484 | 5,4% | 61,1 |
| Sitio completo, 28 días | 10 nov–7 dic 2026 | 7 | 395 | 1,8% | 66,2 |
| Consulta exacta `automatizza`, 3 meses | 20 oct–7 dic 2026 | 7 | 30 | 23,3% | 13,6 |
| Consulta exacta `automatizza`, 28 días | 10 nov–7 dic 2026 | 0 | 11 | 0% | 25,5 |

Desglose de páginas del sitio, sin filtro de consulta, 28 días (10 nov–7 dic):

| Página | Clics | Impresiones | CTR | Posición |
| --- | ---: | ---: | ---: | ---: |
| Portada española | 5 | 39 | 12,8% | 45,4 |
| Software a medida | 1 | 250 | 0,4% | 83,0 |
| Automatización de procesos | 1 | 9 | 11,1% | 40,6 |
| Inteligencia artificial | 0 | 2 | 0% | 8,5 |
| Castelldefels | Sin fila en el listado completo de 36 páginas | — | — | — |

Se transcriben las tarjetas y el desglose tal como los presenta Search Console, sin sumar filas para reemplazar el total del sitio ni recalcular métricas con agregaciones diferentes. La ausencia de fila no se interpreta como una posición cero ni como prueba de exclusión.

### Estado de entrega

Producción permanece en `cca570f028da07ef1273875a98f1320b75e56d50` (PR #18). Este cierre añade exclusivamente pruebas y documentación en la rama `codex/production-consent-validation`, sin cambios en `src`, sin modificar el banner ni rediseñar los pies de proyectos. La parada anterior queda cerrada por la validación del consentimiento y las cinco solicitudes confirmadas. Las 25 alertas originales del validador ad hoc permanecen conservadas con su análisis; no se presenta esa ejecución como verde.

El procedimiento semanal descrito arriba continúa vigente, con rechazo explícito de cookies opcionales en la batería de navegación. Comparar periodos equivalentes y registrar siempre la última fecha disponible. No se ha creado ninguna automatización o solicitud recurrente.


## Cierre aprobado y mejoras residuales no bloqueantes

La titular da por cerrada la fase de optimización SEO y autoriza integrar las pruebas y documentación definitivas tras comprobar el PR. Se mantienen pendientes, como **mejoras no bloqueantes**, sin implementación en este cierre:

- **Enlaces sociales en proyectos:** valorar en una actuación futura expresamente autorizada si conviene extender los perfiles oficiales a los pies propios de proyectos. La ausencia actual conserva el diseño previo; no implica enlaces rotos ni regresión del PR #18.
- **Validador robots:** si se reutiliza el script ad hoc, contrastar sus resultados con un intérprete compatible con la prioridad de reglas de Google. No modificar robots.txt ni sustituir comprobaciones efectivas por búsquedas textuales para conseguir un resultado satisfactorio.

Las 25 alertas originales y su causa permanecen documentadas íntegramente. Los TXT y JSON incluidos son evidencias seleccionadas del informe; no se incorporan archivos temporales de ejecución, capturas, trazas, credenciales ni docs/.Rhistory. No se realizan nuevas solicitudes de indexación ni modificaciones SEO.
