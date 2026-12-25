import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { brandAssets } from "@/lib/brand-assets";
import styles from "./Campaign.module.css";

const { white, width, height } = brandAssets.wordmark;

export function CampaignLogo() {
  return <Image className={styles.logo} src={white} alt="Automatizza" width={width} height={height} sizes="198px" />;
}

export function CampaignHeader({ action }: { action: ReactNode }) {
  return (
    <header className={`${styles.container} ${styles.header}`}>
      <Link href="/" aria-label="Automatizza, inicio"><CampaignLogo /></Link>
      <div className={styles.headerActions}>
        <Link href="/">Volver a la web</Link>
        {action}
      </div>
    </header>
  );
}

export function CampaignFooter({ children }: { children: ReactNode }) {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.container} ${styles.footerInner}`}>
        {children}
        <Link href="/">automatizza.es</Link>
      </div>
    </footer>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className={styles.eyebrow}>{children}</p>;
}

export function FactCard({ title, rows }: { title: string; rows: [string, ReactNode][] }) {
  return (
    <aside className={styles.facts} aria-label={title}>
      <p>{title}</p>
      <dl>
        {rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
    </aside>
  );
}

export type CampaignCard = { title: string; text: string; icon?: ReactNode; label?: string };

export function CampaignCards({ cards, project = false, numbered = false, framed = true }: {
  cards: CampaignCard[];
  project?: boolean;
  numbered?: boolean;
  framed?: boolean;
}) {
  const List = numbered ? "ol" : "ul";
  return (
    <List className={`${styles.cards} ${project ? styles.projectCards : framed ? styles.framedCards : styles.steps}`}>
      {cards.map(({ title, text, label, icon }, index) => (
        <li key={title}>
          {numbered && <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>}
          {icon}
          {label && <span className={styles.cardLabel}>{label}</span>}
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </List>
  );
}
