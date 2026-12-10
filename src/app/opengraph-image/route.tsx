import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { brandAssets } from "@/lib/brand-assets";

export const dynamic = "force-static";
const size = { width: 1200, height: 630 };

export async function GET() {
  const logo = await readFile(join(process.cwd(), "public", brandAssets.logoImage.src.slice(1)));
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", width: "100%", height: "100%", background: "#F7F8F7", borderBottom: "18px solid #4A9CC5" }}>
      {/* The supplied wordmark keeps the current visual identity in social previews. */}
      <img src={`data:image/png;base64,${logo.toString("base64")}`} width={850} height={126} alt="Automatizza" />
      <div style={{ display: "flex", marginTop: 72, fontSize: 34, color: "#002B49", letterSpacing: 2 }}>automatizza.es</div>
    </div>, size,
  );
}
