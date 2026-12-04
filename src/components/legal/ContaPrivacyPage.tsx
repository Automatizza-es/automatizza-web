import Link from "@/components/i18n/LocaleLink";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import styles from "./LegalPage.module.css";

export default function ContaPrivacyPage() {
  return (
    <>
      <Header redesign homeLinks />
      <main className={styles.page}>
        <Container className={styles.container}>
          <Link className={styles.back} href="/politica-de-privacidad">← Volver a la política de privacidad web</Link>
          <p className={styles.eyebrow}>INFORMACIÓN LEGAL · AUTOMATIZZA CONTA</p>
          <h1>Privacidad de Automatizza Conta</h1>
          <p className={styles.intro}>Esta política explica cómo se tratan los datos personales en Automatizza Conta, el servicio de gestión contable y documental de Automatizza. Se aplica al uso del servicio por empresas clientes y sus usuarios autorizados; la política de privacidad web regula, por separado, los datos recogidos en este sitio web.</p>
          <p className={styles.version}>Última actualización: 4 de diciembre de 2026.</p>

          <section aria-labelledby="conta-roles">
            <h2 id="conta-roles">01. Roles y responsabilidad</h2>
            <p>Con carácter general, la empresa cliente determina para qué y cómo se tratan los datos incorporados a Automatizza Conta y actúa como responsable del tratamiento. Automatizza actúa como encargado del tratamiento, siguiendo las instrucciones documentadas del cliente y lo previsto en el contrato aplicable, incluido en su caso el acuerdo de encargo.</p>
            <p>El cliente es responsable de contar con una base jurídica adecuada, facilitar la información exigible a las personas afectadas y gestionar sus solicitudes de derechos. Automatizza prestará la asistencia razonable que corresponda al encargado para que el cliente pueda cumplir sus obligaciones.</p>
          </section>

          <section aria-labelledby="conta-data">
            <h2 id="conta-data">02. Datos tratados</h2>
            <p>El servicio puede tratar datos incluidos en facturas, justificantes y otros documentos contables: datos de proveedores, clientes y contactos, como nombre, identificación fiscal, dirección, datos de contacto, referencias de pago, importes, conceptos y otra información necesaria para la gestión contable y documental.</p>
            <p>También se tratan los datos de los usuarios autorizados por el cliente, como nombre, correo electrónico, empresa, rol, credenciales y registros de acceso o actividad necesarios para administrar y proteger el servicio.</p>
            <p>Si se conecta Gmail, también se tratan la identidad y dirección de la cuenta Google conectada, los tokens de autorización, las etiquetas e identificadores de los mensajes seleccionados, sus metadatos y estructura necesarios para localizar los documentos, los adjuntos compatibles y el historial de importación e incidencias descritos en el apartado 09.</p>
          </section>

          <section aria-labelledby="conta-purposes">
            <h2 id="conta-purposes">03. Finalidades del tratamiento</h2>
            <p>Automatizza trata los datos únicamente para prestar y mantener Automatizza Conta conforme al contrato y a las instrucciones del cliente. Esto incluye la recepción, organización y consulta de documentación; la gestión contable y documental; la autenticación y administración de usuarios; la seguridad y prevención de usos indebidos; el soporte técnico; las copias de seguridad y la continuidad y recuperación del servicio.</p>
            <p>Cuando resulte aplicable, los datos también podrán tratarse para atender obligaciones legales o requerimientos válidos de autoridades competentes. No se utilizan para publicidad, creación de perfiles comerciales ni para fines propios incompatibles con la prestación del servicio.</p>
          </section>

          <section aria-labelledby="conta-providers">
            <h2 id="conta-providers">04. Proveedores y subencargados</h2>
            <p>Para prestar el servicio, Automatizza puede utilizar proveedores que actúan como subencargados bajo las garantías contractuales aplicables:</p>
            <dl className={styles.facts}>
              <div><dt>Supabase</dt><dd>Infraestructura, base de datos y almacenamiento de archivos (Storage) necesarios para operar Automatizza Conta.</dd></div>
              <div><dt>Google Drive</dt><dd>Destino adicional de copias cifradas de la base de datos y de los documentos originales, cuando esté configurado para la continuidad y recuperación del servicio.</dd></div>
              <div><dt>OpenAI</dt><dd>Solo podrá utilizarse si el cliente lo activa expresamente para una empresa concreta. Su uso estará sujeto a revisión humana, límites de gasto y la exclusión de documentos especialmente sensibles. Cuando se habilita la importación desde Gmail, los adjuntos admitidos se envían a su API para extraer información y preparar borradores sujetos a revisión; no se envían los tokens OAuth ni el cuerpo del correo para esta extracción.</dd></div>
            </dl>
            <p>Automatizza selecciona y gestiona estos proveedores para la prestación del servicio y puede actualizar los subencargados cuando resulte necesario, de acuerdo con el contrato aplicable.</p>
          </section>

          <section aria-labelledby="conta-backups">
            <h2 id="conta-backups">05. Copias de seguridad</h2>
            <p>Las copias de seguridad se cifran antes de su envío al destino de copia. Su acceso se limita a las personas responsables de las tareas de recuperación y solo se permite cuando sea necesario para asegurar la continuidad del servicio, investigar una incidencia o restaurar información.</p>
            <p>Las copias no se usan para publicidad, elaboración de perfiles ni para ninguna finalidad distinta de la continuidad y recuperación. Los originales y las copias se tratan con las medidas técnicas y organizativas acordes con su naturaleza y con el contrato aplicable.</p>
          </section>

          <section aria-labelledby="conta-transfers">
            <h2 id="conta-transfers">06. Transferencias internacionales</h2>
            <p>Según la ubicación de los proveedores o de sus subencargados, pueden producirse transferencias internacionales de datos. Cuando sean necesarias, se realizarán con las garantías exigidas por la normativa aplicable, incluidas las cláusulas contractuales tipo u otros mecanismos válidos, junto con las medidas complementarias que correspondan.</p>
          </section>

          <section aria-labelledby="conta-retention">
            <h2 id="conta-retention">07. Conservación</h2>
            <p>Los datos se conservarán durante la vigencia de la relación con el cliente y, una vez finalizada, durante el periodo previsto en el contrato, salvo que una obligación legal exija su conservación durante más tiempo. Las copias de seguridad se eliminarán conforme a sus ciclos de retención y podrán persistir temporalmente hasta que se sobrescriban o expiren de forma segura.</p>
            <p>Desconectar Gmail no elimina automáticamente los documentos ya importados, los datos extraídos ni el historial y la auditoría de importaciones. Su supresión se gestiona conforme a las instrucciones del cliente, el contrato y las obligaciones legales aplicables. Puede solicitarse a través del responsable del tratamiento o del contacto del apartado 08. La eliminación de tokens sigue el procedimiento del apartado 09.</p>
            <p>Los proveedores pueden conservar registros técnicos o de seguridad conforme a sus condiciones aplicables. El envío de documentos a OpenAI no implica una garantía de retención cero ni de eliminación instantánea; puedes consultar sus <a href="https://developers.openai.com/api/docs/guides/your-data">controles de datos de la API</a>.</p>
          </section>

          <section aria-labelledby="conta-rights">
            <h2 id="conta-rights">08. Derechos y contacto</h2>
            <p>Las personas afectadas pueden ejercer los derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad, cuando procedan. Si sus datos se tratan por cuenta de una empresa cliente, deben dirigirse primero a esa empresa como responsable del tratamiento. Automatizza colaborará con el cliente en los términos previstos en el contrato aplicable.</p>
            <p>Para consultas sobre privacidad relacionadas con Automatizza Conta, puedes escribir a <a href="mailto:info@automatizza.es">info@automatizza.es</a>. También puedes presentar una reclamación ante la <a href="https://www.aepd.es/">Agencia Española de Protección de Datos</a>.</p>
          </section>
          <section className={styles.gmailSection} aria-labelledby="conta-gmail">
            <h2 id="conta-gmail">09. Integración opcional con Gmail</h2>
            <p>La integración se conecta desde Configuración → Integraciones de correo por un administrador de la empresa habilitada, con una cuenta Google autorizada. Cada conexión pertenece a una empresa y sus documentos se incorporan únicamente a esa empresa. La autorización de Google no sustituye la base jurídica ni las obligaciones del cliente respecto de las personas cuyos datos aparecen en los documentos.</p>
            <h3>Permisos solicitados y finalidad</h3>
            <dl className={styles.facts}>
              <div><dt><code>openid</code></dt><dd>Identificar la cuenta Google que autoriza la conexión.</dd></div>
              <div><dt><code>https://www.googleapis.com/auth/userinfo.email</code></dt><dd>Obtener y verificar la dirección de correo de la cuenta conectada y mostrarla en Conta.</dd></div>
              <div><dt><code>https://www.googleapis.com/auth/gmail.modify</code></dt><dd>Localizar los mensajes destinados a importar facturas, leer su contenido y adjuntos para identificar los documentos, crear las etiquetas de la integración y añadir o quitar esas etiquetas según el estado del procesamiento.</dd></div>
            </dl>
            <p>Google concede un permiso de correo más amplio que estas etiquetas; las etiquetas no limitan técnicamente el alcance del permiso OAuth. Conta limita su uso a las operaciones de esta integración. No solicita la contraseña de Gmail.</p>
            <h3>Mensajes, adjuntos y etiquetas</h3>
            <p>Conta consulta las etiquetas del buzón para localizar o crear <code>facturas_por_procesar</code>, <code>facturas_procesadas</code> y <code>facturas_error</code>. Solo selecciona para importar los mensajes que llevan <code>facturas_por_procesar</code>. La lectura del mensaje permite recorrer su estructura y recuperar los adjuntos compatibles, incluidas las imágenes de facturas pegadas en el correo; se omiten firmas, logotipos y elementos decorativos reconocibles conforme a los filtros del servicio. No se guarda el cuerpo del correo como documento ni se siguen enlaces externos.</p>
            <p>Cuando todos los documentos del mensaje están preparados para revisión, Conta retira la etiqueta pendiente y aplica <code>facturas_procesadas</code>. Los fallos definitivos se identifican con <code>facturas_error</code>; los temporales pueden reintentarse. «Procesadas» no significa que las facturas hayan sido confirmadas automáticamente. La integración no envía ni elimina correos, no los archiva ni los marca como leídos; modifica únicamente sus tres etiquetas de procesamiento.</p>
            <h3>Almacenamiento, extracción y acceso</h3>
            <p>Los originales se conservan en el almacenamiento privado de Supabase y los datos extraídos, la asociación de documentos y el historial de procesamiento se registran en la base de datos de Conta. Los adjuntos admitidos, o las copias preparadas para extracción, se envían a OpenAI para preparar borradores. La revisión y confirmación corresponden a los usuarios autorizados de la empresa. Se mantienen las restricciones documentales del servicio: solo documentación económica y administrativa; no deben incorporarse datos de salud de pacientes ni documentación especialmente sensible excluida del servicio.</p>
            <p>Los tokens OAuth se almacenan cifrados exclusivamente en el servidor, con AES-256-GCM y vinculados al contexto de la empresa; no se entregan al navegador ni a OpenAI. Las conexiones, los archivos y los registros están sujetos a controles de acceso y aislamiento por empresa.</p>
            <h3>Autorización de segundo plano, pausa y desconexión</h3>
            <p>La sincronización automática exige una autorización expresa del administrador y condiciones documentales vigentes. Puede continuar aunque ese usuario cierre sesión en Conta, mientras su autorización, identidad, permisos y las condiciones aplicables sigan vigentes. Desde Configuración → Integraciones de correo se puede pausar la sincronización o desconectar Gmail.</p>
            <p>Al desconectar, Conta detiene nuevas importaciones, invalida la autorización de segundo plano y solicita a Google la revocación del acceso. Una vez confirmada la revocación, o si Google confirma que el token ya es inválido, se eliminan los tokens almacenados y la asociación con el buzón. Si no puede confirmarse por una incidencia, la conexión queda detenida y pendiente de desconexión; el token permanece cifrado únicamente para reintentar la revocación. También puedes retirar el acceso desde las <a href="https://myaccount.google.com/connections">conexiones de tu cuenta Google</a>. La conservación y supresión de documentos ya importados se rige por el apartado 07; desconectar no borra correos ni etiquetas de tu Gmail.</p>
          </section>

          <section aria-labelledby="conta-google-limited-use">
            <h2 id="conta-google-limited-use">10. Datos de Google y uso limitado</h2>
            <p>El uso y la transferencia de información recibida de las API de Google se ajustarán a la <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a> y a la <a href="https://developers.google.com/workspace/workspace-api-user-data-developer-policy#limited-use">política de datos de Google Workspace, incluidos los requisitos Limited Use</a>.</p>
            <p>Estos datos, incluidos los derivados de ellos, se utilizarán únicamente para prestar las funciones de importación, extracción, revisión y gestión documental de Conta autorizadas por el usuario. No se venderán ni se utilizarán o transferirán para publicidad, segmentación comercial, evaluación de solvencia o entrenamiento, creación o mejora de modelos de inteligencia artificial, incluidos los de propósito general.</p>
            <p>Las transferencias a proveedores se limitarán a las necesarias para prestar esas funciones con la autorización del usuario, o a los supuestos de seguridad, obligación legal u otros expresamente permitidos por Limited Use. El personal de Automatizza o de sus proveedores no podrá leer estos datos salvo acuerdo afirmativo del usuario respecto de datos concretos, necesidad de seguridad o exigencia legal en los términos de esa política.</p>
          </section>
        </Container>
      </main>
      <Footer homeLinks />
    </>
  );
}
