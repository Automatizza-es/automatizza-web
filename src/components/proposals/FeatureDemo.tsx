import type { FeatureId } from "@/lib/proposals/catalog";
import type { FeatureDemos } from "@/lib/proposals/config";
import styles from "./FeatureStack.module.css";

const amounts = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", useGrouping: "always" });

export function FeatureDemo({ id, data }: { id: FeatureId; data: FeatureDemos }) {
  switch (id) {
    case "advisor": {
      const { period, shared, reviewed } = data.advisor;
      return <div className={styles.demo}>
        <p className={styles.demoTitle}>{period}</p>
        <dl className={styles.metrics}>
          <div><dt>Compartidos</dt><dd>{shared}</dd></div>
          <div><dt>Revisados</dt><dd>{reviewed}</dd></div>
          <div><dt>Pendientes</dt><dd>{shared - reviewed}</dd></div>
        </dl>
        <progress className={styles.progress} value={reviewed} max={shared} aria-label="Documentos revisados"/>
      </div>;
    }
    case "payments":
      return <dl className={`${styles.demo} ${styles.metrics}`}>
        <div><dt>Pendiente de cobro</dt><dd>{amounts.format(data.payments.receivable)}</dd></div>
        <div><dt>Pendiente de pago</dt><dd>{amounts.format(data.payments.payable)}</dd></div>
      </dl>;
    case "assistant":
      return <div className={`${styles.demo} ${styles.messages}`} aria-label="Conversación de ejemplo en WhatsApp">
        <p className={styles.sent}>{data.assistant.request}</p>
        <p className={styles.received}>{data.assistant.response}</p>
      </div>;
    default:
      return null;
  }
}
