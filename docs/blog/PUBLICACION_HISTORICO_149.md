# Preparación de publicación del histórico — 29 de noviembre de 2026

## Estado y alcance

Preparación terminada en la rama local `codex/publicacion-historico-149`, sobre `9545322e5547a85a84c62088f50dea451e571b4d`. Consulta remota de `main` realizada en esta sesión: coincide con esa base, sin nuevos commits de Eva. La entrega se propone en una PR hacia `main`, sin fusión ni despliegue en producción.

Los 149 artículos importados anteriormente están preparados con `draft: false`, `published: true`, `migrationApproved: true` y `publishedAt: '2026-11-29'`. Esta última fecha debe ajustarse al día real si se publican posteriormente. Las fechas originales permanecen intactas. No se ha repetido la importación.

El catálogo contiene 162 históricos y seis modernos. Los 13 históricos anteriores, los seis modernos y las 16 imágenes existentes conservan los hashes del estado anterior a la importación. Se mantiene el calendario editorial; solo CRM está publicado entre los modernos y los otros cinco siguen ocultos.

El índice histórico muestra 18 artículos por página, nueve páginas en total, ordenadas por fecha original. Los filtros conservan la categoría al paginar. Los canonical de los listados conservan el filtro y normalizan la página al mismo valor mostrado, también ante valores inválidos o fuera de rango. Las URL de los artículos no cambian.

Las 21 correspondencias de origen no confirmadas siguen documentadas en [origenes-historicos-pendientes-21.csv](origenes-historicos-pendientes-21.csv), idéntico al registro de la importación. Las **149 redirecciones desde mjlopezz.com quedan pendientes** y fuera de esta PR. No se han generado ni activado redirecciones; las 21 correspondencias inciertas deben confirmarse antes de cualquier activación futura.

## Validación final

- Compilación local con configuración de producción: correcta, incluido TypeScript.
- ESLint y revisión de diferencias de código/documentación: correctos. `git diff --cached --check` detecta espacios finales heredados en los Markdown importados y CRLF del CSV original; se conservan para no modificar el material de origen. No hay avisos de espacios en el código ni en la documentación redactada.
- 104 pruebas correctas: runtime 4, blog 10, contacto 25, analítica 39, idiomas 12, datos estructurados 5 y seguridad 9. No se enviaron formularios reales.
- Batería SEO: 180 escenarios HTTP/página correctos en copias temporales de producción y preview.
- Ensayo de publicación aislada: CRM y un histórico sin portada responden 200 con metadatos, fechas y sitemap correctos; los otros 166 artículos y la revisión privada permanecen ocultos en esa copia temporal.
- 149 páginas nuevas comprobadas por HTTP local: respuesta 200, canonical exacto del mapa, título, descripción, fecha original, `BlogPosting` y `index, follow` en configuración de producción.
- Los 149 destinos coinciden con el inventario del paquete; los 162 históricos están en el sitemap de producción local.
- Los 114 enlaces internos transformados aparecen en el HTML y sus destinos responden 200.
- Nueve páginas de 18 tarjetas; 162 destinos únicos, sin repeticiones. Filtros y canonical de páginas fuera de rango comprobados por HTTP.
- Rutas privadas de revisión, ZIP, documentación y `/api/blog-images/null`: 404 en la configuración de producción local.
- Revisión visual realizada en la preparación previa, sin cambios posteriores en los componentes: índice, última página, filtro de recursos y artículo sin portada. Escritorio de 1280 px y móvil de 390 y 320 px: sin desbordamiento horizontal en las vistas comprobadas. Sin errores de consola observados.
- Exclusiones comprobadas con Git y en las 4.621 referencias de trazado de compilación: sin ZIP, respaldos, archivos de entorno, configuración local de Vercel ni documentación privada en los artefactos. `.env.example` sigue siendo la plantilla versionada, sin credenciales reales.
- Comparación con `origin/main`: los 19 artículos anteriores y sus assets permanecen idénticos. Comparación con el ZIP: en los 149 nuevos solo cambian los cuatro campos de publicación previstos; se conserva la integridad del paquete local.

La indexabilidad se ha verificado con configuración de producción en un servidor local. La preview permanece deliberadamente protegida y con `noindex`; estas comprobaciones no significan que los artículos ya estén publicados en el dominio real.

## Vista previa existente de Vercel

- [Archivo histórico para revisar](https://automatizza-kru7dyck7-mjlopezzs-projects.vercel.app/blog/historico).
- [Blog moderno](https://automatizza-kru7dyck7-mjlopezzs-projects.vercel.app/blog).
- [Detalle del despliegue](https://vercel.com/mjlopezzs-projects/automatizza-web/wk7FurCL72vk4AoLcr2fjk3j98G5).

Despliegue `dpl_wk7FurCL72vk4AoLcr2fjk3j98G5`, estado `READY`, entorno `preview`, sin URL de producción asignada. Requiere una cuenta autorizada en el proyecto Vercel.

Comprobación autenticada del índice remoto: HTTP 200, 18 tarjetas, canonical de `https://automatizza.es/blog/historico` y metadatos `noindex, nofollow`. La consulta anónima responde 302 hacia autenticación.

El acceso técnico utilizado durante la comprobación anterior fue revocado y se verificó que la protección SSO permanecía intacta. Esta preparación de la PR no crea ni mantiene accesos persistentes de Vercel. Las 149 rutas y todos sus enlaces se verifican localmente; la comprobación remota anterior de contenido se limita al índice.

## Límites y siguiente paso

No se ha desplegado en producción, modificado `mjlopezz.com` ni activado ninguna redirección 301. La rama de producción del proyecto Vercel sigue siendo `main`. El commit de migración se revisa en una PR independiente hacia `main`; fusionarla o publicar requiere autorización posterior.

Los enlaces externos históricos se conservan; no se han vuelto a auditar contra sus destinos. Persiste el aviso no bloqueante de Node `MODULE_TYPELESS_PACKAGE_JSON`.

La revisión de la PR es el siguiente paso antes de autorizar la publicación. El runtime aislado usado es Node 24.22.3; no se ha cambiado la instalación global.
