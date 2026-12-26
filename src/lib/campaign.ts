import { campaignParameters } from "./analytics/attribution";

export const EVENT_DATE_LABEL = "[Jueves 28 de enero]";
export const EVENT_CAPACITY_LABEL = "[aforo]";
export const EVENT_REGISTRATION_URL: string = "";

export const DIAGNOSTIC_ORIGIN = "diagnostico-2027";
export const DIAGNOSTIC_TITLE = "Diagnóstico de automatización 2027 gratis · Automatizza";
export const EVENT_TITLE = "Factory Match · Afterwork de lanzamiento de Automatizza";

const KEYBOARD_START_MADRID = "2027-01-09";
const madridDate = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit" });

export type Cover = "luces" | "teclado";
export function isCover(value: unknown): value is Cover {
  return value === "luces" || value === "teclado";
}

export function selectCover(override: unknown, now = new Date()): Cover {
  return isCover(override) ? override : madridDate.format(now) >= KEYBOARD_START_MADRID ? "teclado" : "luces";
}

export function visitCampaign(preferCurrent = false) {
  const current = campaignParameters(window.location.search);
  try {
    const key = "automatizza-first-visit-utm";
    let first = window.sessionStorage.getItem(key);
    if (first === null) {
      const entry = window.performance.getEntriesByType("navigation")[0];
      const landing = entry ? new URL(entry.name) : window.location;
      first = landing.origin === window.location.origin ? campaignParameters(landing.search).toString() : "";
      window.sessionStorage.setItem(key, first);
    }
    return preferCurrent && current.size ? current : campaignParameters(first);
  } catch {
    return current;
  }
}
