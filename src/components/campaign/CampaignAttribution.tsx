"use client";

import { useEffect } from "react";
import { visitCampaign } from "@/lib/campaign";

export function CampaignAttribution() {
  useEffect(() => { visitCampaign(); }, []);
  return null;
}
