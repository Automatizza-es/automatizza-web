# SEO local de Castelldefels

Revisión: 9 de diciembre de 2026. Rama: `codex/seo-local-castelldefels-20261209`.

## Cambios

- Nueva página española `/castelldefels`, integrada en el registro único `routes` e `indexableRoutes`. El sitemap y `pageMetadata` existentes generan sus datos sin una estrategia SEO paralela.
- Servicios enlazados, caso real de La Factory con fotografía existente, área de trabajo presencial/remota, cuatro FAQ y CTA a Contacto. Se reutilizan Header, Footer, Container, ServiceFaq, ProcessAutomationMotion y los estilos editoriales de servicios. El CSS nuevo solo adapta las filas de servicios.
- La Factory: nombre completo del cliente, title y description solicitados, contexto local en introducción, software a medida y automatización en la solución y enlace contextual a la página local. Se conserva la URL, estructura y recursos del caso. Las traducciones internacionales publicadas se conservan; se actualizan las claves del catálogo para los textos españoles revisados. El nombre propio completo del cliente se comparte entre idiomas.
- Contacto español: ubicación operativa visible, dirección, email y enlace local, sin modificar formulario ni textos legales. Las páginas internacionales de Contacto conservan su contenido anterior.
- Enlace contextual adicional desde «Sobre Automatizza» en la portada española. No se incorpora la página al menú principal ni se repiten enlaces locales en todos los pies.
- Registro permitido de analytics ampliado para la nueva ruta; se conserva el comportamiento de consentimiento.

## Metadata final de /castelldefels

- Title: **Automatización y software a medida en Castelldefels | Automatizza**
- Description: **Automatización de procesos, software a medida e inteligencia artificial para empresas de Castelldefels y el Baix Llobregat. Soluciones adaptadas a procesos reales.**
- H1: **Automatización y software a medida para empresas en Castelldefels**
- Canonical: **https://automatizza.es/castelldefels**
- Alternates: `es` y `x-default`, ambos al canonical. No existen equivalentes EN/FR/PT; sus URLs devuelven 404 y el selector solo ofrece español.
- Producción: indexable e incluida en sitemap. Preview/local: `noindex, nofollow`; sitemap vacío, conforme a la política existente.

## Datos estructurados

Se conserva el grafo único existente en las portadas: WebSite, Organization, Brand e ImageObject, con los mismos IDs. No se duplica en la página local ni se incorpora FAQPage.

La Organization sigue identificando a Grain Store Technology, S.L. Se mantienen `name`, `legalName`, email, taxID y domicilio legal en Córdoba. Se añaden únicamente:

- `location`, un Place llamado «Automatizza · La Factory Coworking Castelldefels», con `address` de tipo PostalAddress: `streetAddress: Av. Pineda, 2`, `postalCode: 08860`, `addressLocality: Castelldefels`, `addressRegion: Barcelona`, `addressCountry: ES`.
- `areaServed`: Castelldefels (City), Baix Llobregat (AdministrativeArea), Barcelona (AdministrativeArea) y España (Country).

No se recomienda cambiar ahora Organization a LocalBusiness: la entidad actual representa al titular legal y el modelo permite indicar por separado la ubicación operativa. LocalBusiness podría expresar un establecimiento concreto, pero no se ha verificado aquí una ficha de Google Business Profile ni su correspondencia con esa entidad. No hay una ventaja demostrada que justifique cambiar la identidad del grafo. No se añaden teléfono, horarios, coordenadas, reseñas, puntuaciones, precios ni identificadores de GBP.

## Verificación técnica

Con Node 24.22.3, el runtime exigido por el proyecto:

| Comprobación | Resultado |
| --- | --- |
| TypeScript (`npx tsc --noEmit`) | OK |
| Lint (`npm run lint`) | OK |
| Build (`npm run build`) | OK |
| Contacto | 25 pruebas OK |
| Analytics | 39 pruebas OK |
| i18n | 13 pruebas OK |
| Structured data | 6 pruebas OK |
| Seguridad | 9 pruebas OK |
| Runtime | 4 pruebas OK |
| Blog | 12 pruebas OK |
| Publicación de blog | OK, copia temporal aislada |
| SEO | 188 escenarios HTTP OK, producción y preview aislados |
| `git diff --check` | OK |

La suite SEO comprueba metadata única, H1 único, canonical, hreflang, selector, sitemap, indexación por entorno, headers de seguridad/CSP, rutas 404 y enlaces internos rastreables. Se amplía para la ruta local y sus enlaces de entrada. La description exacta solicitada para La Factory supera el límite genérico del test; se valida expresamente su texto completo en lugar de recortarla.

Los primeros intentos de build y pruebas con build no pudieron descargar Google Fonts dentro del sandbox. Al ejecutarlos con acceso de red pasaron; no se modificaron las fuentes ni la configuración para evitar esta dependencia existente. El build muestra avisos preexistentes de un lockfile externo y del tipo de módulo del blog.

## Revisión manual

Preview local en `http://127.0.0.1:3100`:

- `/castelldefels`, `/contacto` y `/proyectos/la-factory-coworking`: revisadas en escritorio (1440 px), móvil (390 px) y vista intermedia. Las tres caben en 390 px sin desbordamiento horizontal.
- Menú móvil, navegación de escritorio, FAQ desplegable y enlaces entre las tres páginas: correctos.
- Selector local: únicamente español. Cambio de idioma del caso La Factory a inglés: correcto; la suite HTTP comprueba también francés y portugués.
- Metadata/canonical/alternates de la página local revisados en el DOM. Sitemap y variantes producción/preview verificados por HTTP en las pruebas aisladas.
- Formulario presente y con sus controles conservados; la configuración local lo deja deshabilitado. No se verificó un envío real desde el navegador. La validación y entrega se cubren con 25 pruebas de contacto y proveedor simulado; no se enviaron correos reales.
- No se cambia CSP, configuración de seguridad, consentimiento ni datos jurídicos.

## Archivos

Creados:

- `src/app/(spanish)/castelldefels/page.tsx`
- `src/components/pages/CastelldefelsPage.tsx`
- `src/components/pages/CastelldefelsPage.module.css`
- `docs/reviews/seo-local-castelldefels.md`

Modificados:

- `src/lib/i18n/routes.ts`
- `src/lib/i18n/messages.ts`
- `src/lib/analytics/consent.ts`
- `src/lib/structured-data.ts`
- `src/components/projects/projectDetails.ts`
- `src/components/projects/ProjectDetailPage.tsx`
- `src/components/pages/ContactPage.tsx`
- `src/components/contact/ContactPage.module.css`
- `src/components/home/AboutSection.tsx`
- `src/components/home/AboutSection.module.css`
- `scripts/test-seo.mjs`
- `tests/i18n.test.mjs`
- `tests/structured-data.test.mjs`

El archivo no versionado `docs/.Rhistory` ya estaba presente al empezar; se conserva y no forma parte del cambio. No se modifica main, no se hace merge y no se reescribe historial publicado.
