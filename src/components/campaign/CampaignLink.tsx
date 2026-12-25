"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { trackCampaignEvent, type CampaignEvent } from "@/lib/analytics/browser";
import type { Cover } from "@/lib/campaign";

type Props = Pick<ComponentProps<"a">, "className" | "children"> & { href: string; event: CampaignEvent; cover?: Cover };

export function CampaignLink({ event, cover, ...props }: Props) {
  const onClick = () => trackCampaignEvent(event, cover);
  if (props.href.startsWith("#")) return <a {...props} onClick={onClick} />;
  return <Link {...props} onClick={onClick} />;
}
