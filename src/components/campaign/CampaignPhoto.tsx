import Image from "next/image";
import type { Cover } from "@/lib/campaign";
import styles from "./Campaign.module.css";

export const campaignPhotos = {
  luces: { src: "/images/campana-2027/luces.png", alt: "Guirnalda de luces azules que escribe Feliz 2027", width: 1024, height: 1024 },
  teclado: { src: "/images/campana-2027/teclado.png", alt: "Teclado con las teclas Ctrl, C y V desgastadas", width: 2048, height: 2048 },
};

export function CampaignPhoto({ photo, lead = false }: { photo: Cover; lead?: boolean }) {
  const { src, alt, width, height } = campaignPhotos[photo];
  const subject = photo === "luces" ? styles.lights : styles.keyboard;
  if (lead) {
    return (
      <div className={`${photo === "luces" ? styles.lightsLead : styles.keyboardLead} ${subject}`}>
        {photo === "luces" && (
          <Image className={styles.lightsBackdrop} src={src} alt="" width={width} height={height} quality={90} sizes="100vw" />
        )}
        <Image src={src} alt={alt} width={width} height={height} quality={90} sizes="100vw" preload />
      </div>
    );
  }
  return (
    <div className={`${styles.photo} ${subject}`} data-reveal>
      <Image src={src} alt={alt} width={width} height={height} quality={90}
        sizes="(max-width: 760px) calc(100vw - 32px), 580px" />
    </div>
  );
}
