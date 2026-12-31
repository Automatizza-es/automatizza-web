# Lanzamiento de las landings de enero de 2027

Fecha prevista **30 de diciembre de 2026 a las 10:00, hora de Madrid**. El [PR #25](https://github.com/Automatizza-es/automatizza-web/pull/25) permanece en borrador. El merge y la publicación requieren autorización expresa.

## Verificación previa

- **Correo.** El 26 de diciembre de 2026 a las 12:41 (Madrid) se envió una solicitud ficticia desde la calculadora al formulario de Diagnóstico en modo de prueba local. La API devolvió HTTP 202 y Resend confirmó `delivered`. La titular confirmó la recepción en `info@automatizza.es`, con portada, UTM y datos ficticios. [Consulta de correos enviados en Resend](https://resend.com/docs/api-reference/emails/retrieve-email)
- **Privacidad en modo real.** El mismo día a las 12:56 (Madrid), en local con el modo de prueba desactivado, se comprobó el rechazo sin casilla en la interfaz y el rechazo de una versión obsoleta de la política en el servidor, ambos antes de contactar con Resend. Con la casilla marcada, la API devolvió HTTP 202 y Resend registró la entrega de una solicitud ficticia. El correo contiene «Privacidad: aceptada expresamente» y «Versión de la política: 2026-10-20-prelanzamiento-1». El correo interno es el registro de esa aceptación y Resend aporta la fecha del envío.
- **Navegación y UTM.** Verificadas las dos portadas y Factory Match a 1440 y 390 px, incluidos fondos, anclas, foco del formulario y enlace a la calculadora. El enlace del panel de resultados de la calculadora conserva las UTM iniciales hasta el correo. Las UTM válidas en la URL de Diagnóstico tienen prioridad. El formulario conserva su validación, consentimiento y protecciones de Contacto.
- **Fecha de corte.** Se probó la página real con el mismo build de Next.js y el reloj del servidor controlado. A las 23:59:59 del 8 de enero en Madrid devuelve Luces. A las 00:00:00 del 9 de enero (8 de enero a las 23:00 UTC) devuelve Teclado. Los dos valores de `?portada=` funcionan a ambos lados del corte y la página se sirve con `Cache-Control: no-store`.
- **Factory Match.** La URL de inscripción está vacía. La página muestra el aviso de próxima inscripción, permanece en `noindex` y queda fuera del sitemap de producción. Mantener esta configuración hasta confirmar fecha, aforo y URL del evento.
- **Pruebas.** Lint y build en Node 24. Pasaron contacto, analítica, i18n, datos estructurados, seguridad, runtime, blog, publicación de blog y movimiento. SEO pasó 222 escenarios con builds aislados de producción y preview. Playwright pasó 25 pruebas de navegación y omitió el caso exclusivo de móvil en escritorio según su configuración. La suite de consentimiento pasó las cuatro pruebas en el sitio publicado.

## Analítica verificada en el entorno de pruebas

En el contenedor de producción `GTM-59RBDRPH` se creó el espacio de trabajo **Campaña enero 2027**. La importación añadió cuatro activadores, cuatro etiquetas y una variable. GTM mostró cero modificaciones y cero eliminaciones. El borrador apunta al flujo de producción `G-1Y94M3HZRB` y requiere autorización para publicarse. [Borrador de campaña en GTM](https://tagmanager.google.com/#/container/accounts/6382952044/containers/267359924/workspaces/5)

La comprobación se hizo desde la aplicación local con el contenedor QA `GTM-PX58SXM2` en vista previa y el flujo QA `G-W8FCKV1F52`. Se usó un envío ficticio con Resend simulado. Tag Assistant confirmó un disparo por cada una de las tres interacciones de Diagnóstico y GA4 DebugView recibió un evento de cada tipo. Se abrió `diagnostico_enviado` en DebugView y se comprobó `portada=luces`. Factory Match permanece sin inscripción, por lo que su etiqueta se conserva en el borrador sin probar el clic desde la web. [DebugView de QA](https://analytics.google.com/analytics/web/#/a412289704p571698088/admin/debugview/overview)

En la aplicación también se comprobó la primera visita a la calculadora con UTM tras aceptar cookies y los eventos de Diagnóstico en `dataLayer`, con `portada` y sin valores del formulario. La prueba de correo efectuada en modo de prueba local se excluye de conversiones.

| Activador de evento personalizado | Nombre del evento en GA4 | Parámetros de campaña |
| --- | --- | --- |
| `diagnostico_enviado` | `diagnostico_enviado` | `portada` desde una variable de capa de datos |
| `diagnostico_reserva_clic` | `diagnostico_reserva_clic` | `portada` desde una variable de capa de datos |
| `diagnostico_calculadora_clic` | `diagnostico_calculadora_clic` | `portada` desde una variable de capa de datos |
| `factory_match_reserva_clic` | `factory_match_reserva_clic` | Sin `portada`. Verificar ausencia de disparos mientras el registro esté pendiente. |

Usar la etiqueta base de GA4 existente en cada entorno, mantener el consentimiento analítico y las variables de URL y referente canónicos. En la prueba validar un evento por interacción, el valor de `portada` y el bloqueo tras rechazar cookies. Registrar la versión publicada de GTM antes del lanzamiento. Publicar las etiquetas solo con autorización.

## Publicación y comprobación posterior

1. Confirmar autorización y hora en Madrid. En Vercel, identificar el deployment que sirve `automatizza.es` inmediatamente antes del cambio y registrar su URL o ID y su commit. La referencia de producción registrada al preparar esta revisión fue [`2b61a7b`](https://github.com/Automatizza-es/automatizza-web/deployments/Production). Confirmarla de nuevo el día del lanzamiento.
2. En la configuración **Production** de Vercel, confirmar `CONTACT_FORM_ENABLED=true`, `CONTACT_FORM_TEST_MODE=false`, el origen de producción en `CONTACT_ALLOWED_ORIGINS` y las variables privadas de Resend ya configuradas para Contacto. Confirmar también el interruptor de analítica y la versión de GTM cuando corresponda.
3. Tras la autorización, publicar desde la rama de producción mediante el flujo del PR. Verificar que Vercel marca el despliegue correcto como activo y que el dominio canónico sirve el commit previsto.
4. Abrir `/diagnostico`, las dos portadas forzadas y `/factory-match` en escritorio y móvil. Revisar calculadora → diagnóstico, formulario, sitemap y estado de inscripción. El 30 de diciembre, `/diagnostico` debe mostrar Luces por defecto. Si se autoriza una prueba en producción, enviar una sola solicitud ficticia y comprobar la bandeja y GA4 con consentimiento.

## Rollback

1. Si una incidencia impide reservar, altera la portada o afecta a rutas existentes, registrar la hora, el síntoma y el deployment activo. En Vercel, usar **Instant Rollback** desde **Production Deployment** y seleccionar el último deployment válido anotado antes de publicar. Vercel reasigna el dominio a ese build y recupera su configuración. [Procedimiento oficial de Instant Rollback](https://vercel.com/docs/instant-rollback)
2. Confirmar que `automatizza.es` apunta al deployment elegido y comprobar `/`, `/calculadora`, `/contacto` y `/sitemap.xml`. Si el deployment anterior es previo a la campaña, ambas landings deben comportarse como antes de publicarla. Las solicitudes ya entregadas siguen en el buzón.
3. Si la incidencia está en una versión de GTM publicada durante el lanzamiento, recuperar por separado la versión anterior del contenedor. El rollback de Vercel solo restaura el sitio.
4. Si Instant Rollback no está disponible, preparar un PR que revierta el cambio de campaña según cómo se integró el PR #25, comprobar su preview y tramitar su publicación autorizada. Mantener el historial de `main`. Tras el rollback, Vercel suspende la asignación automática de dominios de producción. Para recuperar el flujo normal, validar una corrección y promover el deployment corregido con autorización. [Gestión posterior al rollback](https://vercel.com/docs/instant-rollback)
