import Image from "next/image";
import type { Cover } from "@/lib/campaign";
import styles from "./Campaign.module.css";

export const campaignPhotos = {
  luces: { src: "/images/campana-2027/luces.jpg", alt: "Guirnalda de luces azules que escribe Feliz 2027", width: 1024, height: 1024 },
  teclado: { src: "/images/campana-2027/teclado.jpg", alt: "Teclado con las teclas Ctrl, C y V desgastadas", width: 1600, height: 1600 },
};

export function CampaignPhoto({ photo, lead = false }: { photo: Cover; lead?: boolean }) {
  const { src, alt, width, height } = campaignPhotos[photo];
  return (
    <div className={`${styles.photo} ${photo === "luces" ? styles.lights : styles.keyboard}`} data-reveal>
      <Image src={src} alt={alt} width={width} height={height} unoptimized preload={lead} />
    </div>
  );
}
