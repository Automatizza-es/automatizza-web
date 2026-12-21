"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { essential, type FeatureId } from "@/lib/proposals/catalog";
import type { Proposal } from "@/lib/proposals/config";
import { FeatureDemo } from "./FeatureDemo";
import { ProposalIcon, type IconName } from "./ProposalIcons";
import styles from "./FeatureStack.module.css";

const icons: Record<FeatureId, IconName> = {
  expenses: "scan",
  advisor: "shield",
  invoices: "document",
  quotes: "document",
  payments: "payment",
  contacts: "people",
  assistant: "chat",
  companies: "buildings",
};

export function FeatureStack({ featureDemos }: Pick<Proposal, "featureDemos">) {
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stack = stackRef.current;
    if (!stack) return;
    const animated = window.matchMedia("(min-width: 900px) and (min-height: 720px) and (prefers-reduced-motion: no-preference)");
    const cards = Array.from(stack.querySelectorAll<HTMLElement>("[data-stack-card]"));
    let frame = 0;

    const update = () => {
      frame = 0;
      if (!animated.matches) return;
      const bounds = stack.getBoundingClientRect();
      if (bounds.bottom < 0 || bounds.top > window.innerHeight) return;
      const positions = cards.map(card => card.getBoundingClientRect());
      const zoom = stack.currentCSSZoom ?? Number(getComputedStyle(stack).getPropertyValue("--proposal-content-scale") || 1);
      cards.forEach((card, index) => {
        const next = positions[index + 1];
        const current = positions[index];
        const overlap = next ? Math.max(0, Math.min(1, (current.bottom - next.top) / Math.max(1, current.height - 11 * zoom))) : 0;
        const scale = 1 - overlap * .035;
        card.style.setProperty("--stack-scale", String(scale));
        // Tuck taller cards behind a shorter one once their panels overlap.
        const coveredBottom = positions.slice(index + 1).reduce((bottom, later) =>
          later.top < current.bottom ? Math.min(bottom, later.bottom) : bottom,
          current.bottom);
        const trim = Math.max(0, current.height - (coveredBottom - current.top) / scale);
        card.style.setProperty("--stack-clip", trim > 1 ? `inset(0 0 ${trim / zoom}px 0 round var(--card-radius))` : "none");
        card.style.setProperty("--stack-angle", `${(index % 2 ? 1 : -1) * overlap * .72}deg`);
      });
    };

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    window.addEventListener("scroll", schedule, { passive: true });
    const observer = new ResizeObserver(() => {
      const height = Math.max(...cards.map(card => card.offsetHeight));
      stack.style.setProperty("--stack-height", `${height}px`);
      schedule();
    });
    cards.forEach(card => observer.observe(card));
    animated.addEventListener("change", schedule);
    schedule();
    return () => {
      window.removeEventListener("scroll", schedule);
      observer.disconnect();
      animated.removeEventListener("change", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={stackRef} className={styles.stack} style={{ "--stack-layers": essential.length - 1 } as CSSProperties} aria-label="Funcionalidades de Conta Essential">
    {essential.map((feature, index) => <article key={feature.id} className={styles.card} data-stack-card={feature.id} style={{ "--stack-index": index } as CSSProperties} aria-labelledby={`feature-${feature.id}`}>
      <div className={styles.panel}>
        <div className={styles.intro}>
          <span className={styles.icon}><ProposalIcon name={icons[feature.id]} size={23}/></span>
          <h3 id={`feature-${feature.id}`}>{feature.title}</h3>
          <p>{feature.description}</p>
        </div>
        <ul className={styles.details} role="list">
          {feature.details.map(detail => <li key={detail}><ProposalIcon name="check" size={15}/><span>{detail}</span></li>)}
        </ul>
        {feature.note && <p className={styles.note}>{feature.note}</p>}
        <FeatureDemo id={feature.id} data={featureDemos}/>
      </div>
    </article>)}
  </div>;
}
