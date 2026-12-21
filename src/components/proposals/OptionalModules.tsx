import { modules, money, type ModuleId } from "@/lib/proposals/catalog";
import type { Proposal } from "@/lib/proposals/config";
import { ProposalIcon } from "./ProposalIcons";
import styles from "./OptionalModules.module.css";

const projectAmount = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", useGrouping: "always", minimumFractionDigits: 0 });

const descriptions: Record<ModuleId, string> = {
  projects: "Organiza los documentos y controla los costes de cada obra.",
  "ai-quotes": "Convierte la oferta del industrial en un presupuesto editable para tu cliente.",
};

type OptionalModulesProps = Pick<Proposal, "allowedModules" | "moduleDemos" | "pricing"> & {
  selected: ModuleId[];
  onSelect: (id: ModuleId) => void;
};

export function OptionalModules({ allowedModules, moduleDemos, pricing, selected, onSelect }: OptionalModulesProps) {
  const available = modules.filter(module => allowedModules.includes(module.id));
  if (!available.length) return null;
  const { projects, "ai-quotes": quotes } = moduleDemos;

  return <section id="modulos" className={`container editorial-container ${styles.section}`} aria-labelledby="modulos-title">
    <header className={styles.heading}>
      <h2 id="modulos-title">Conta, a tu medida.</h2>
      <p>Añade las funcionalidades que realmente necesita tu negocio.</p>
    </header>
    <div className={styles.grid}>
      {available.map(module => {
        const isProject = module.id === "projects";
        const isSelected = selected.includes(module.id);
        const action = isSelected ? "Ver en presupuesto" : "Seleccionar módulo";

        return <article key={module.id} className={`${styles.card} ${isProject ? styles.projects : styles.quotes}`}>
          <ProposalIcon name={isProject ? "folder" : "spark"} size={25}/>
          <h3>{module.name}</h3>
          <p className={styles.description}>{descriptions[module.id]}</p>
          <ul className={styles.features} role="list">
            {module.features.map(feature => <li key={feature}><ProposalIcon name="check" size={15}/><span>{feature}</span></li>)}
          </ul>
          {isProject ? <div className={styles.demo}>
            <p className={styles.demoTitle}>{projects.title}</p>
            <dl className={styles.metrics}>
              <div><dt>Presupuestado</dt><dd>{projectAmount.format(projects.budgeted)}</dd></div>
              <div><dt>Coste ejecutado</dt><dd>{projectAmount.format(projects.executed)}</dd></div>
            </dl>
            <progress className={styles.progress} value={projects.executed} max={projects.budgeted} aria-label="Coste ejecutado respecto al presupuesto"/>
          </div> : <ol className={`${styles.demo} ${styles.flow}`} role="list" aria-label="Del presupuesto industrial al presupuesto comercial">
            <li><ProposalIcon name="document" size={17}/><span>{quotes.input}</span></li>
            <li><span className={styles.down} aria-hidden="true">↓</span><span>{quotes.rules}</span></li>
            <li><ProposalIcon name="check" size={17}/><span>{quotes.output}</span></li>
          </ol>}
          <div className={styles.footer}>
            <p className={styles.price}><strong>+{money(pricing.modules[module.id])}</strong> <span>/mes sin IVA</span></p>
            <p className={styles.implementation}>Implantación personalizada aparte</p>
            <a className="button button-secondary" href="#presupuesto" aria-label={`${action}: ${module.name}`} onClick={() => onSelect(module.id)}>
              {action} <ProposalIcon name="arrow" size={16}/>
            </a>
          </div>
        </article>;
      })}
    </div>
    <p className={styles.disclaimer}>Los módulos son opcionales y se contratan por separado.</p>
  </section>;
}
