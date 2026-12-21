import type { ReactNode } from "react";

const shapes = {
  document: <><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v5h5M9 12h6m-6 4h6"/></>,
  scan: <><path d="M8 3H4v4m12-4h4v4M4 17v4h4m12-4v4h-4M7 10h10M7 14h10"/></>,
  people: <><circle cx="9" cy="8" r="3"/><path d="M3 20v-3a6 6 0 0 1 12 0v3M16 5a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5v1"/></>,
  payment: <><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18m-14 5h4"/></>,
  buildings: <><rect x="3" y="8" width="8" height="13" rx="1"/><rect x="13" y="3" width="8" height="18" rx="1"/><path d="M6 12h2m-2 4h2m8-9h2m-2 4h2m-2 4h2"/></>,
  shield: <><path d="m12 3 8 3v6c0 4-3 7-8 9-5-2-8-5-8-9V6z"/><path d="m8 12 3 3 5-6"/></>,
  chat: <><path d="M20 11a8 8 0 0 1-8 8 9 9 0 0 1-3-.5L4 21l1.5-5A8 8 0 1 1 20 11Z"/><path d="M8 11h8m-8 3h5"/></>,
  folder: <path d="M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v10H3z"/>,
  spark: <><path d="m12 3 2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/><path d="M19 3v4m-2-2h4"/></>,
  chart: <><path d="M4 4v16h16M8 15v2m4-6v6m4-10v10"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  image: <><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m4 18 5-5 3 3 4-5 4 6"/></>,
  mic: <><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0m-7 7v3m-4 0h8"/></>,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof shapes;
export function ProposalIcon({ name, size = 24 }: { name: IconName; size?: number }) {
  return <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{shapes[name]}</svg>;
}
