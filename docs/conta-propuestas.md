# Propuestas privadas de Automatizza Conta

## Auditoría y arquitectura (21/12/2026)

- La web corporativa usa Next.js App Router, React, TypeScript, CSS Modules, Inter y Space Grotesk. Las páginas públicas tienen layouts español e internacional, SEO, navegación y consentimiento de analítica. La infraestructura publicada es Vercel. No hay un sistema de autenticación comercial existente en esta web.
- Rama local `codex/conta-propuestas`, sin push ni despliegue. El contenido público y la aplicación Conta quedan intactos; se añade únicamente una ruta privada con su propio layout, sin analítica ni navegación pública. Se reutilizan las variables de color, tipografías, contenedores, botones y logotipo corporativos.
- La referencia FactuPro inspira tarjetas breves, ejemplos conceptuales y conversación interactiva. La propuesta incluye navegación anclada, tarjetas, dos módulos independientes, simulación de texto/foto/voz, privacidad, comparación, configurador y fases de implantación. Tablas desplazables y controles adaptados a móvil; animaciones respetan preferencias de movimiento reducido.

## Datos y reutilización

- `src/lib/proposals/catalog.ts`: catálogo común, estados y cálculo. Todas las funcionalidades se marcan previstas o pendientes de validación porque este repositorio comercial no acredita el estado de Conta. Cambiar a `available` solamente tras confirmación funcional. Los ejemplos son ficticios.
- `src/lib/proposals/config.ts`: configuración exclusivamente de servidor, con datos de destinatario, empresa, textos, fecha, referencia, precios, módulos habilitados y selección inicial. Añadir una entrada por cliente. Las tarifas generales se declaran en `generalTariffs`; `tariffOverrides` define las condiciones particulares. La tarifa y las horas de implantación se configuran por propuesta. Sin módulos, Essential mantiene la configuración estándar sin coste.
- `src/lib/proposals/comparison.ts`: comparación y fuentes oficiales consultadas el 21/12/2026. FactuPro 19,95 €/mes o 15,95 €/mes con anual; Holded Basic 34 €/mes y Standard 69 €/mes, precios de referencia después de promoción (17 y 34,50 €/mes durante tres meses, respectivamente). Holded exige una suscripción por NIF. El dato de bancos Basic es contradictorio en la página oficial (1 y 5), por lo que queda limitado sin cifra cerrada. Se indican los límites de escáner, usuarios y facturación confirmados y las funciones sin evidencia. No se presupone que FactuPro cobre por NIF. La comparativa debe actualizarse cuando cambien los planes.

## Acceso y vista local

Con Node 24.22.3 o posterior de la línea 24:

```sh
CONTA_PROPOSAL_KEYS='{"conta-inmobiliaria":"conta-preview-local-2026-12-21"}' npm run dev -- --hostname 127.0.0.1 --port 3219
```

Abrir `http://127.0.0.1:3219/propuestas/conta-inmobiliaria` e introducir `conta-preview-local-2026-12-21`, una clave de demostración exclusivamente local. El entorno por defecto no habilita ninguna propuesta. Para acceso real, generar una clave aleatoria de al menos 24 caracteres diferente por cliente en la variable de servidor `CONTA_PROPOSAL_KEYS`, nunca en `NEXT_PUBLIC_*`, ni en Git. La clave se comprueba en servidor, se deriva una cookie HttpOnly, SameSite Strict, Secure en producción, con duración de ocho horas y alcance a la ruta individual. Rotar la clave revoca sesiones anteriores; cerrar sesión borra la cookie. La página y la descarga validan la autorización separadamente. Las rutas no están en sitemap ni en menú; las respuestas tienen noindex/no-store. La configuración de un cliente no se importa en componentes cliente, solo se envía al usuario ya autorizado su propuesta concreta. Antes de lanzamiento, configurar claves aleatorias, verificar en el entorno de despliegue los encabezados y autorización, y definir el protocolo para entregar y rotar claves.

## Documento

El PDF se genera en servidor usando la configuración autorizada y los parámetros validados. Incluye datos de emisor recuperados del aviso legal existente, datos de cliente pendientes, referencia, fecha, cuota mensual y anual, horas e implantación, coste del primer año sin IVA, condiciones de ejecución, validez provisional de 30 días y aceptación. Revisar los datos fiscales del cliente, validez, alcance y estados antes de emitir formalmente. No se inicia facturación, alta ni desarrollo desde la sección.

## Comprobaciones de la primera versión local

- TypeScript y ESLint de los archivos nuevos y la configuración: correctos.
- Playwright Chromium: escritorio 1440 × 1000 y móvil 390 × 844; portada, configurador y conversación de demostración revisados, sin desbordamiento horizontal en móvil ni errores de JavaScript. Clave incorrecta rechazada, acceso válido habilitado, PDF sin sesión y tras cerrar sesión devuelve 404, configuración inválida devuelve 400. La cuota pasa de 59 € (2 empresas y ambos módulos) a 34 € (1 empresa y 1 módulo) y vuelve a 59 €.
- PDF de ejemplo: dos páginas A4, texto extraíble, renderizado y revisión visual de ambas páginas. Total 59 €/mes, 708 €/año e implantación 500–800 € sin IVA; mensual con IVA 71,39 €.
- Verificación adicional de 320, 768 y 1024 px: ningún desbordamiento horizontal de la página.
- Compilación optimizada `npm run build`: correcta con acceso a Google Fonts; ambas rutas de propuestas figuran como dinámicas.

## Revisión estética solicitada

Se utiliza directamente el CSS de la portada (`HeroSection.module.css`), su fotografía, fondo marino, red animada, tipografía Inter y botones redondeados, así como los estilos de cabecera de la home y su menú móvil. Los encabezados de contenido utilizan `SectionHeading` y las entradas al hacer scroll utilizan `EditorialMotion`. Se ajustaron los espacios, tarjetas con visual separado, simulación y configurador a las composiciones de la home. Se verificaron capturas de la home y la propuesta a 1440 px, la propuesta a 390 px, anchos de 320/768/1024 px, menú móvil, selección, descarga PDF y acceso privado. Los cambios se limitan a la sección comercial privada.

## Rediseño basado en el ZIP de referencia (21/12/2026)

- Se auditó `automatizza-presupuestos-claros-main.zip`: React 19/Tailwind 4 son compatibles a nivel de presentación. El proyecto utiliza Vite y TanStack Start/Router, Radix, Lucide y un cálculo de presupuesto propio incompatible con los importes comerciales acordados. Se han trasladado las composiciones de `src/routes/index.tsx` y los patrones de `src/styles.css` a componentes React y CSS Modules de la ruta privada de Next.js, sin incorporar su router, sus dependencias, sus servicios ni su lógica comercial.
- Por indicación expresa posterior, la cabecera y el fondo de la portada conservan los componentes y estilos anteriores. El resto sigue la referencia: escena de producto sobre fondo azul pastel, tarjetas amplias azul/salmón/salvia, conversación en un panel de dos columnas, módulos con precios separados, comparativa resumida y desplegable, configurador con panel de resumen pastel y pasos de implantación. Se mantienen Inter, Space Grotesk, el logotipo original, el azul acero y el marino de Automatizza. No se utilizan fotos en las secciones de contenido ni cursivas.
- Se incorporaron dos capturas reales de componentes de Conta en pruebas, verificadas visualmente y con datos sintéticos: `app-facturas/.local/checks/pendientes/desktop.png` y `app-facturas/.local/checks/dashboard-comparison/desktop.png`. El segundo escenario corresponde a `scripts/test-dashboard-comparison-ui.mjs` con importes sintéticos. Las capturas son de pruebas, no de clientes. Se almacenan en `public/images/conta/` y se identifican como tales. No se ha modificado la aplicación Conta ni se ha accedido a su base de datos.
- Se preservan el catálogo, sus estados, cálculo, datos por cliente, protección de acceso, comparación completa, enlaces oficiales, PDF y condiciones. El resumen de mercado permite desplegar todos los detalles.
- Validación Chromium: 1440, 1024, 768, 390 y 320 px; sin desbordamientos, sin errores JavaScript. Capturas seleccionables, conversación interactiva, comparación expandible, menú móvil, selección 59 → 34 → 59 €, descarga PDF y comprobación de autorización (404 sin sesión y tras cerrar sesión).
- Compilación optimizada final de Next.js, TypeScript y ESLint correctos. PDF de la selección completa comprobado con 59 €/mes, 708 €/año e implantación provisional de 500–800 €. Se mantiene la rama `codex/conta-propuestas` y no se ha desplegado.

## Compactación comercial y tarjetas apiladas (21/12/2026)

- Se reduce la propuesta a cinco bloques: portada breve, Essential, módulos, presupuesto con comparativa desplegable, e implantación con privacidad y descarga. Conserva cabecera, fondo, tipografías, colores y configurador de la revisión aprobada. Desaparecen las secciones independientes de demostración y privacidad. Las capturas reales de pruebas se conservan como enlaces dentro de la tarjeta de cobros y pagos.
- `FeatureStack.tsx` muestra ocho funciones con los iconos y colores pastel existentes. Cada tarjeta usa `position: sticky` con desplazamiento superior progresivo. El desplazamiento nativo del documento hace entrar y apilar las tarjetas; un listener pasivo sincronizado con `requestAnimationFrame` ajusta ligeramente la escala y recoge el borde inferior de las tarjetas anteriores al solaparse. No hay bloqueo de rueda, desplazamiento ni teclado. En pantallas menores de 900 px, ventanas de altura inferior a 720 px y con preferencia de movimiento reducido, las tarjetas siguen el flujo normal del documento.
- La configuración por cliente contiene `featureExamples`, `moduleExamples` y `assistantExamples`, con ejemplos ficticios específicos de la actividad. Se separó la función de presupuestos convencionales del catálogo para reflejar las ocho tarjetas y mantener ese alcance en el PDF. La demostración de WhatsApp conserva sus tres modalidades como una parte de la tarjeta del asistente.
- El configurador mantiene el cálculo y la descarga de la selección. Los precios comparados verificados el 21/12/2026 y sus fuentes permanecen disponibles en un único desplegable. Las tarjetas de módulos mantienen su alcance íntegro en desplegables. Implantación y privacidad comparten un panel breve con condiciones ampliables y descarga formal.
- Verificación de desplazamiento real en Chromium: 8 tarjetas sucesivas fijadas a 116, 127, 138, 149, 160, 171, 182 y 193 px respectivamente; la rueda mueve la siguiente tarjeta mientras la anterior permanece fija y se escala al solaparse. La pila conserva sus capas hasta la octava y se libera antes de módulos. Se comprobó el modo de movimiento reducido, el flujo en 320/390/768 px, el apilado en 1024 px, ausencia de desbordamiento horizontal, WhatsApp, comparación, configurador y descarga. Sin modificaciones de Conta ni despliegue.

## Ajuste visual de las tarjetas de Essential

Las tarjetas se limitan a 900 px y utilizan superficies en azul grisáceo, blanco y gris claro, con el azul marino y la tipografía corporativa. En escritorio los anclajes sticky se calculan a partir de la altura de la ventana y de la pila. El solapamiento controla la escala y una rotación alterna suave. Las ocho demostraciones se componen con HTML y CSS, con cifras y ejemplos ficticios configurables por propuesta en `featureDemos` y `assistantExamples`. Los estados del catálogo se conservan para el documento comercial y en la página se informa del alcance previsto una sola vez, antes de las tarjetas.

## Revisión de alcance y presentación

Essential sigue el nuevo orden editorial. Las ocho tarjetas alinean el contenido a la izquierda y solo gestoría, cobros y pagos y WhatsApp llevan demostraciones. Los datos de muestra se definen en `featureDemos` y `moduleDemos`. El apilado mide la tarjeta más alta y deja espacio de lectura entre entradas. En móvil y con movimiento reducido usa el flujo normal. Los módulos se presentan por separado en un panel estático, con ejemplos del coste de obra y de la transformación de presupuestos. Se mantienen los importes, el cálculo y la comparativa.

## Actualización de tarifas e implantación

- Tarifas generales sin IVA: Essential 29 €/mes para una empresa y 49 €/mes para dos. Suplementos de 19 €/mes por módulo.
- Propuesta inmobiliaria: 29 €/mes para una empresa y 39 €/mes para dos. Suplementos de 15 €/mes por módulo aplicado una vez al conjunto si se comparte el alcance. Implantación especial a 20 €/h: 10 h para Proyectos, 15 h para Presupuestos IA. El primer año se estima con 12 cuotas completas y el pago único.
- El configurador y el PDF comparten el cálculo del catálogo. La comparativa conserva las cifras y fuentes históricas hasta la próxima revisión. Se comprobaron las ocho combinaciones de empresas y módulos en navegador y PDF, así como la paginación del presupuesto mínimo y completo.
