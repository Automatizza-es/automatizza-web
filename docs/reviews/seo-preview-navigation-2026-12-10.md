# Diagnóstico de navegación del PR #18 — 10 de diciembre de 2026

## Resultado y límites de la conclusión

No se ha reproducido un fallo persistente de navegación, una página en blanco definitiva ni un error de hidratación en los builds optimizados de la rama SEO o de main. No hay evidencia que justifique cambiar el código de la aplicación.

La comprobación anterior se dio por fallida sin esperar una condición de finalización del contenido. Se ha vuelto a observar la URL/título de destino mientras la vista anterior seguía en la captura inmediata; una comprobación posterior muestra el H1 y contenido correctos sin modificar la aplicación. En una recarga supervisada del preview se observó primero la solicitud de documento pendiente y después el servicio correcto. Esto confirma la necesidad de sincronizar la comprobación con el contenido visible; no permite afirmar retrospectivamente una causa de aplicación que no ha quedado registrada.

Además, el navegador conectado por extensión corresponde al perfil Eva y devuelve la pantalla de acceso protegido de Vercel. El perfil nativo Automatizza sí puede abrir el preview. Esta diferencia de autenticación es real, pero no se ha demostrado que causase la alerta original. No se han leído cookies, reutilizado credenciales entre perfiles ni cambiado Deployment Protection.

## Evidencias

- Rama SEO inicial: `70ea00e0f7df08fdd454a0ed898038f15c97a795`.
- Main: `c4bbb2add0d5089b2609372bc327f32678b8aa16`.
- Preview de referencia existente: commit `487b912065543b5cc71e841c4b7f7045672ac7e4`. Su árbol Git coincide exactamente con main: `686fe507bd9165f0c0166daa363c82a6c64b8a9e`.
- Preview SEO: `https://automatizza-8u4b94n3z-mjlopezzs-projects.vercel.app`.
- Preview de referencia: `https://automatizza-qvkq2ghsb-mjlopezzs-projects.vercel.app`. Comprobada manualmente en el perfil Automatizza la navegación portada → software a medida, con H1 y contenido correctos.
- La consola del preview SEO autenticado no mostró excepciones JavaScript ni errores de hidratación en las observaciones realizadas. Sí mostró avisos de CSS/fuentes precargados y no usados inmediatamente; no se han ocultado ni tratado como prueba de fallo fatal.
- En DevTools se observaron recursos CSS/JS con 200 y recursos/RSC cacheados con 304. Una recarga mostró DOMContentLoaded 374 ms, Load 773 ms y Finish 1,41 s. El H1 final fue «Desarrollo de software a medida para empresas.».
- La comparación automática utiliza copias aisladas de ambas versiones, la misma instalación de dependencias, Chromium y `VERCEL_ENV=preview`, sin copiar archivos `.env`. Comprueba HTML visible y errores, además de las respuestas RSC.

## Revisión de código y alcance de la corrección

Revisados `SiteDocument.tsx`, `PageStructuredData.tsx`, `seo.ts`, componentes de servicios, layouts de idiomas, `ProjectRouteScroll`, selector de idiomas, cabecera y política de seguridad. Las mejoras SEO no cambian el router ni la autenticación. No hay middleware/proxy de navegación en el proyecto; las cabeceras y redirecciones de Next y la política CSP permanecen sin cambios.

La corrección se aplica al procedimiento y a la cobertura de validación: esperar URL + H1 exacto + H1 visible + un único main, y registrar errores de ejecución y respuestas de red. No se introduce una supuesta corrección de aplicación sin un caso que falle. No se retiran mejoras SEO ni mecanismos de seguridad.

Archivos añadidos/modificados en esta ampliación:

- `tests/navigation/navigation.spec.ts`: regresiones de navegador y diagnóstico de consola/red.
- `playwright.config.ts`: Chromium de escritorio y móvil; sin reintentos que oculten fallos.
- `scripts/test-navigation.mjs`: build optimizado y servidor aislados; permite comparar otra carpeta de fuentes y producción/preview sin tocar servidores existentes.
- `package.json` y `package-lock.json`: Playwright exclusivamente como dependencia de desarrollo y comando `test:navigation`.
- `.gitignore`: excluye trazas, capturas y resultados de pruebas para evitar publicar datos de diagnóstico/sesión.
- Este informe.

No se incluye `docs/.Rhistory`. No se cambian textos legales, migración, URLs, funcionalidades, configuración de producción ni Search Console.

## Regresiones

Cada prueba usa un contexto nuevo. Se comprueba:

1. Acceso directo y recarga de los tres servicios y tres proyectos.
2. Portada → cada servicio → retroceso → avance, comprobando el H1 correspondiente en cada paso.
3. Navegación entre proyectos y restauración con retroceso/avance.
4. Cambio entre español, inglés, francés y portugués, con contenido visible y atributo lang.
5. Apertura, navegación y cierre del menú móvil.
6. Transición RSC retenida deliberadamente: la vista anterior durante la petición pendiente no se confunde con un fallo; al liberarla debe aparecer el servicio correcto.
7. Ausencia de errores de consola, pageerror, recursos propios fallidos y respuestas RSC con un tipo de contenido inesperado.

Resultados: **25 pruebas satisfactorias y una omisión intencionada** (el caso exclusivo de menú móvil en escritorio) por ejecución. Se han verificado main en modo preview, rama SEO en modo preview y rama SEO en modo producción. La rama también superó la batería original de **122 pruebas unitarias, 218 escenarios SEO**, lint y publicación aislada. Los builds de las pruebas son builds optimizados reales.

Para ejecutar con Node 24:

```sh
npm ci
npx playwright install chromium
npm run test:navigation
NAVIGATION_ENVIRONMENT=production npm run test:navigation
NAVIGATION_SOURCE_DIR=/ruta/a/copia-de-main npm run test:navigation
```

Las trazas de fallo quedan en `test-results/` (ignorado por Git). No se envían formularios. Para un servidor ya iniciado se puede usar `NAVIGATION_BASE_URL=http://127.0.0.1:3218 npx playwright test`.

## Entrega y comprobación remota

El PR #18 debe permanecer abierto. La actualización genera un nuevo preview; su resultado y comprobación manual se registrarán en el PR y en la respuesta de entrega. No hay autorización vigente para fusionar, desplegar en producción o pedir indexaciones. La ausencia de una reproducción persistente se comunica expresamente; no se presenta como una causa raíz de aplicación confirmada.
