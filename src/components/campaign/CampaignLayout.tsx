import Image from "next/image";
import type { ReactNode } from "react";
import { brandAssets } from "@/lib/brand-assets";
import faqStyles from "@/components/home/FaqSection.module.css";
import headingStyles from "@/components/home/SectionHeading.module.css";
import styles from "./Campaign.module.css";

export function CampaignLogo() {
  const logo = brandAssets.wordmark;
  return <Image src={logo.white} alt="Automatizza" width={logo.width} height={logo.height} sizes="116px" className={styles.logo} />;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className={styles.eyebrow}>{children}</p>;
}

export function CampaignHeading({ id, eyebrow, children }: { id: string; eyebrow: string; children: ReactNode }) {
  return (
    <header className={headingStyles.theme} data-reveal>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className={faqStyles.title}>{children}</h2>
    </header>
  );
}

export function CampaignFaq({ questions }: { questions: readonly (readonly [string, string])[] }) {
  return (
    <div className={styles.questions} data-reveal>
      {questions.map(([question, answer]) => (
        <details className={faqStyles.item} key={question}>
          <summary className={faqStyles.summary}>
            <h3><span>{question}</span><span className={faqStyles.icon} aria-hidden="true" /></h3>
          </summary>
          <p className={faqStyles.answer}>{answer}</p>
        </details>
      ))}
    </div>
  );
}

export function FactCard({ title, rows, showTitle = false }: { title: string; rows: [string, ReactNode][]; showTitle?: boolean }) {
  return (
    <aside className={styles.facts} aria-label={title} data-reveal>
      {showTitle && <p className={styles.factsTitle}>{title}</p>}
      <dl>
        {rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
    </aside>
  );
}

export type CampaignCard = { title: string; text: string; icon?: ReactNode; label?: string };

export function CampaignCards({ cards, project = false, numbered = false }: {
  cards: CampaignCard[];
  project?: boolean;
  numbered?: boolean;
}) {
  const List = numbered ? "ol" : "ul";
  return (
    <List className={`${styles.cards} ${project ? styles.projectCards : numbered ? styles.steps : styles.benefits}`}>
      {cards.map(({ title, text, label, icon }, index) => (
        <li key={title} data-reveal>
          {numbered && <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>}
          {icon}
          <div>
            {label && <p className={styles.cardLabel}>{label}</p>}
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        </li>
      ))}
    </List>
  );
}
