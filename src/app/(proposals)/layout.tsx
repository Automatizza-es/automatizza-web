import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "@/app/globals.css";
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const space = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"], display: "swap" });
export const metadata: Metadata = { title: "Propuesta privada | Automatizza", robots: { index: false, follow: false, noarchive: true } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="es" className={`${inter.variable} ${space.variable}`}><body>{children}</body></html>;
}
