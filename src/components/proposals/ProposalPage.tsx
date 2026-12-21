"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { ProposalHero } from "./ProposalHero";
import { FeatureStack } from "./FeatureStack";
import { OptionalModules } from "./OptionalModules";
import { ProposalIcon, type IconName } from "./ProposalIcons";
import { EditorialMotion } from "@/components/home/EditorialMotion";
import { brandAssets } from "@/lib/brand-assets";
import { calculate, essential, implementationExplanation, moduleQuote, modules, money, sharedModuleTerms, type ModuleId } from "@/lib/proposals/catalog";
import type { Proposal } from "@/lib/proposals/config";
import { comparisonPlans, comparisonRows, consulted, sources } from "@/lib/proposals/comparison";
import styles from "./Proposal.module.css";
import moduleStyles from "./OptionalModules.module.css";

const moduleIcons: Record<ModuleId, IconName> = { projects: "folder", "ai-quotes": "spark" };

function SectionTitle({ title, children, centered = false }: { title: string; children?: ReactNode; centered?: boolean }) {
  return <header className={`${styles.heading} ${centered ? styles.centerHeading : ""}`} data-reveal="">
    <div><h2>{title}</h2></div>
    {children && <p className={styles.headingDescription}>{children}</p>}
  </header>;
}
export default function ProposalPage({ proposal, logout }: { proposal: Proposal; logout: () => Promise<void> }) {
  const [companies, setCompanies] = useState(proposal.initialCompanies);
  const [selected, setSelected] = useState<ModuleId[]>(proposal.initialModules);
  const availableModules = modules.filter(module => proposal.allowedModules.includes(module.id));
  const totals = calculate(proposal.pricing, companies, selected);
  const toggle = (id: ModuleId) => setSelected(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);
  const pdfUrl = `/propuestas/${proposal.slug}/pdf?companies=${companies}&modules=${selected.join(",")}`;

  return <div className={styles.page}>
    <EditorialMotion/>
    <ProposalHero proposal={proposal} logout={logout}/>
    <main>
      <section id="essential" className={`container editorial-container ${styles.section} ${styles.essentialSection}`}>
        <SectionTitle title="Lo esencial, en un solo lugar.">Funcionalidades previstas en la propuesta. Las demostraciones usan datos ficticios.</SectionTitle>
        <FeatureStack featureDemos={proposal.featureDemos}/>
      </section>

      <OptionalModules
        allowedModules={proposal.allowedModules}
        moduleDemos={proposal.moduleDemos}
        pricing={proposal.pricing}
        selected={selected}
        onSelect={id => setSelected(current => current.includes(id) ? current : [...current, id])}
      />

      <section id="presupuesto" className={styles.pricing}>
        <div className={`container editorial-container ${styles.section}`}>
          <SectionTitle centered title="Una cuota que encaja con tu negocio."/>
          <div className={styles.configurator}>
            <div className={styles.controls}>
              <div className={styles.basePlan}><div><h3>Conta Essential</h3><div className={styles.planBenefits}>{proposal.pricing.standardSetup === 0 && <p className={styles.freeSetup}><ProposalIcon name="check" size={15}/>Configuración estándar gratuita</p>}<p>Usuarios incluidos: {proposal.includedUsers}</p></div></div><strong>{money(totals.baseMonthly)}<small>/mes</small></strong></div>
              <fieldset><legend>Número de empresas</legend><div className={styles.options}>{proposal.pricing.companies.map(option => <label key={option.count}><input type="radio" name="companies" value={option.count} checked={companies === option.count} onChange={() => setCompanies(option.count)}/><span>{option.count} {option.count === 1 ? "empresa" : "empresas"}<strong>{money(option.monthly)}/mes</strong></span></label>)}</div></fieldset>
              <div className={styles.planScope}>
                <h4>Alcance previsto de Essential</h4>
                <ul role="list">{essential.map(feature => <li key={feature.id}><ProposalIcon name="check" size={14}/>{feature.title}</li>)}</ul>
              </div>
              <fieldset>
                <legend>Módulos opcionales</legend>
                <p className={styles.moduleHelp}>Las funcionalidades a medida requieren horas de análisis, definición, desarrollo e implantación personalizada.</p>
                <div className={styles.moduleOptions}>
                  {availableModules.map(module => {
                    const quote = moduleQuote(proposal.pricing, module.id);
                    const theme = module.id === "projects" ? moduleStyles.projects : moduleStyles.quotes;
                    return <label className={`${styles.checkbox} ${theme}`} key={module.id}>
                      <span className={styles.optionHeader} id={`quote-name-${module.id}`}><ProposalIcon name={moduleIcons[module.id]} size={20}/>{module.name}</span>
                      <input type="checkbox" checked={selected.includes(module.id)} onChange={() => toggle(module.id)} aria-labelledby={`quote-name-${module.id}`} aria-describedby={`quote-monthly-${module.id} quote-cost-${module.id}`}/>
                      <span className={styles.optionMonthly} id={`quote-monthly-${module.id}`}><strong>+{money(quote.monthly)}</strong> <span>/mes</span></span>
                      <span className={styles.optionSetup} id={`quote-cost-${module.id}`}><span>Implantación estimada · pago único</span><strong>{money(quote.setup)}</strong><small>{quote.hours} h × {money(quote.hourlyRate)}/h</small></span>
                    </label>;
                  })}
                </div>
              </fieldset>
            </div>
            <div className={styles.total}>
              <h3>Tu presupuesto</h3>
              <div aria-live="polite">
                <section className={styles.budgetBlock} aria-labelledby="cuota-recurrente">
                  <h4 id="cuota-recurrente">Cuota mensual recurrente</h4>
                  <strong className={styles.amount}>{money(totals.monthly)}<small>/mes</small></strong>
                  <dl className={styles.budgetLines}>
                    <div><dt>Conta Essential · {companies} {companies === 1 ? "empresa" : "empresas"}</dt><dd>{money(totals.baseMonthly)}/mes</dd></div>
                    {totals.moduleLines.map(module => <div key={module.id}><dt>{module.name}</dt><dd>{money(module.monthly)}/mes</dd></div>)}
                  </dl>
                </section>
                <section className={styles.budgetBlock} aria-labelledby="implantacion-pago-unico">
                  <h4 id="implantacion-pago-unico">Implantación personalizada: pago único</h4>
                  {totals.moduleLines.length ? <>
                    <strong className={styles.amount}>{money(totals.setup)}</strong>
                    <p className={styles.budgetCaption}>{totals.hours} h estimadas</p>
                    <dl className={styles.budgetLines}>
                      <div><dt>Configuración estándar de Essential</dt><dd>{proposal.pricing.standardSetup ? money(proposal.pricing.standardSetup) : "Gratis"}</dd></div>
                      {totals.moduleLines.map(module => <div key={module.id}><dt>{module.name}<small>{module.hours} h × {money(module.hourlyRate)}/h</small></dt><dd>{money(module.setup)}</dd></div>)}
                    </dl>
                  </> : <p className={styles.noSetup}>{totals.setup ? money(totals.setup) : "Sin coste de implantación"}</p>}
                </section>
                <dl className={`${styles.budgetLines} ${styles.budgetBlock} ${styles.firstYear}`}>
                  <div><dt>Total estimado del primer año</dt><dd>{money(totals.firstYear)}</dd></div>
                  <div className={styles.secondYear}>
                    <dt>Segundo año estimado <small>12 cuotas mensuales, sin implantación</small></dt>
                    <dd>{money(totals.annual)}</dd>
                  </div>
                </dl>
                <p className={styles.budgetCaption}>Importes sin IVA.</p>
              </div>
              <a href={pdfUrl} className="button button-primary">Descargar presupuesto PDF <ProposalIcon name="arrow" size={17}/></a>
            </div>
          </div>
          <div className={styles.budgetDetails}>
            <details>
              <summary><span>¿Por qué hay un coste de implantación?</span><span aria-hidden="true">+</span></summary>
              <p>La configuración estándar de Essential es gratuita. {implementationExplanation}</p>
              <p>El primer año se estima con 12 cuotas completas y el pago único. La cuota de cada módulo comienza cuando esté operativo. {sharedModuleTerms}</p>
            </details>
            <details id="comparativa">
              <summary><span id="comparativa-titulo">Compara los planes</span><span aria-hidden="true">+</span></summary>
              <div className={styles.comparison}>
                <p className={styles.comparisonIntro}>Cuotas mensuales o equivalentes mensuales de cada solución.</p>
                <p className={styles.compareHint}>Desliza la tabla para ver todos los planes.</p>
                <div className={styles.compare} tabIndex={0} role="region" aria-labelledby="comparativa-titulo">
                  <table aria-labelledby="comparativa-titulo">
                    <thead><tr><th scope="col" aria-label="Concepto"/>{comparisonPlans.map(name => <th scope="col" key={name}><span>{name}</span></th>)}</tr></thead>
                    <tbody>{comparisonRows(proposal.pricing, proposal.includedUsers).map(([label, ...cells]) => (
                      <tr key={label}>
                        <th scope="row">{label}</th>
                        {cells.map((cell, index) => <td key={comparisonPlans[index]}><span>
                          {typeof cell === "boolean" ? (
                            <span className={cell ? styles.compareCheck : styles.compareDash} role="img" aria-label={cell ? "Incluido" : "No incluido"}>{cell ? "✓" : "–"}</span>
                          ) : cell === "Plus" ? <span className={styles.comparePlus}>{cell}</span> : cell}
                        </span></td>)}
                      </tr>
                    ))}</tbody>
                  </table>
                </div>
                <p className={styles.note}>* FactuPro se calcula con dos suscripciones, pendiente de confirmación. Holded requiere una suscripción por NIF. Sus precios en la tabla son los ordinarios, sin la promoción del 50 % durante tres meses. La columna de Conta recoge el alcance previsto y las condiciones de esta propuesta.</p>
                <p className={styles.note}>Consulta del {consulted}. Precios de referencia sujetos a cambios. Holded y Conta sin IVA. Tratamiento del IVA de FactuPro pendiente de confirmación.</p>
                <div className={styles.links}>{sources.map(source => <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label} ↗</a>)}</div>
              </div>
            </details>
          </div>
        </div>
      </section>
    </main>
    <footer className={styles.footer}><div className="container editorial-container"><a href="#inicio" aria-label="Volver al inicio"><Image src={brandAssets.wordmark.dark} alt="Automatizza" width={132} height={20} unoptimized/></a><span>{proposal.number} · {proposal.date}</span><span>Propuesta privada · Borrador para revisión</span></div></footer>
  </div>;
}
