import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

function accessKey(slug: string): string | undefined {
  try {
    const keys = JSON.parse(process.env.CONTA_PROPOSAL_KEYS ?? "{}");
    const key = Object.hasOwn(keys, slug) ? keys[slug] : undefined;
    return typeof key === "string" && key.length >= 24 ? key : undefined;
  } catch { return undefined; }
}
function digest(value: string) { return createHash("sha256").update(value).digest("hex"); }
function matches(a: string, b: string) { return timingSafeEqual(Buffer.from(digest(a)), Buffer.from(digest(b))); }
const cookieName = (slug: string) => `conta-proposal-${slug}`;
const sessionValue = (slug: string, key: string) => digest(`conta-session:${slug}:${key}`);
export async function authorized(slug: string) {
  const key = accessKey(slug);
  const session = (await cookies()).get(cookieName(slug))?.value;
  return Boolean(key && session && matches(session, sessionValue(slug, key)));
}
export async function authorize(slug: string, password: string) {
  const key = accessKey(slug);
  if (!key || !matches(password, key)) return false;
  (await cookies()).set(cookieName(slug), sessionValue(slug, key), { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: `/propuestas/${slug}`, maxAge: 60 * 60 * 8 });
  return true;
}
export async function revoke(slug: string) {
  (await cookies()).set(cookieName(slug), "", { path: `/propuestas/${slug}`, maxAge: 0 });
}
