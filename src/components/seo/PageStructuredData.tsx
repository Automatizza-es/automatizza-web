import { breadcrumbStructuredData, serializeStructuredData, serviceStructuredData } from "@/lib/structured-data";
import { canonicalUrl } from "@/lib/seo";
import { localePath, type Locale } from "@/lib/i18n/routes";
import { serviceMetadata, type serviceSeo } from "@/lib/service-seo";

type Breadcrumb = { name: string; url: string };

export function PageStructuredData({ path, name, locale = "es", parents = [], serviceDescription }: {
  path: string; name: string; locale?: Locale; parents?: readonly Breadcrumb[]; serviceDescription?: string;
}) {
  const homeNames = { es: "Inicio", en: "Home", fr: "Accueil", pt: "Início" };
  const breadcrumb = breadcrumbStructuredData([
    { name: homeNames[locale], url: canonicalUrl(localePath("home", locale)!) },
    ...parents,
    { name, url: canonicalUrl(path) },
  ]);
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeStructuredData(breadcrumb) }} />
    {serviceDescription && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeStructuredData(serviceStructuredData(path, name, serviceDescription)) }} />}
  </>;
}

export function ServiceStructuredData({ id, locale }: { id: keyof typeof serviceSeo; locale: Locale }) {
  const metadata = serviceMetadata(id, locale);
  return <PageStructuredData path={localePath(id, locale)!} locale={locale}
    name={String(metadata.title).split(" | ")[0]} serviceDescription={metadata.description!} />;
}
