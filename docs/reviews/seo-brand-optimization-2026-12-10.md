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
