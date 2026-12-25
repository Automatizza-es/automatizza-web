"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { trackCampaignEvent, type CampaignEvent } from "@/lib/analytics/browser";
import type { Cover } from "@/lib/campaign";

type Props = Omit<ComponentProps<typeof Link>, "onClick"> & { event: CampaignEvent; cover?: Cover };

export function CampaignLink({ event, cover, ...props }: Props) {
  return <Link {...props} onClick={() => trackCampaignEvent(event, cover)} />;
}
