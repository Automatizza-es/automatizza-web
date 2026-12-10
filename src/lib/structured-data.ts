import { brandAssets } from "./brand-assets";
import { privacyPolicy } from "../content/privacy";
import { languageInfo, locales } from "./i18n/routes";
import { siteOrigin } from "./seo";
import { brandName, brandAlternateName, officialProfiles } from "./brand";

// One identity for the whole domain, shared by all language homepages.
// Do not derive these IDs or the public logo from request/preview hosts.
export const siteIdentityIds = {
  website: `${siteOrigin}/#website`,
  organization: `${siteOrigin}/#organization`,
  brand: `${siteOrigin}/#brand`,
  logo: `${siteOrigin}/#logo`,
} as const;

// Reused by the homepage graph, article publisher and service provider. Postal
// addresses are deliberately not propagated to articles or service pages.
export function organizationIdentity() {
  return {
    "@type": "Organization",
    "@id": siteIdentityIds.organization,
    name: brandName,
    alternateName: brandAlternateName,
    legalName: privacyPolicy.legalName,
    url: siteOrigin,
    logo: { "@id": siteIdentityIds.logo },
    sameAs: officialProfiles.map(profile => profile.url),
  };
}

export function breadcrumbStructuredData(items: readonly { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${items.at(-1)!.url}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem", position: index + 1, name: item.name, item: item.url,
    })),
  };
}

export function serviceStructuredData(path: string, name: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${new URL(path, siteOrigin)}#service`,
    name, description, url: new URL(path, siteOrigin).toString(),
    provider: organizationIdentity(),
  };
}

export function siteIdentityStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": siteIdentityIds.website,
        name: brandName,
        alternateName: brandAlternateName,
        url: siteOrigin,
        inLanguage: locales.map(locale => languageInfo[locale].tag),
        publisher: { "@id": siteIdentityIds.organization },
        about: { "@id": siteIdentityIds.brand },
      },
      {
        ...organizationIdentity(),
        email: privacyPolicy.rightsEmail,
        taxID: privacyPolicy.taxId,
        // Service-area business: no public establishment or postal address.
        // The legal notice keeps its separately authorized registered office.
        areaServed: [
          { "@type": "City", name: "Castelldefels" },
          { "@type": "AdministrativeArea", name: "Baix Llobregat" },
          { "@type": "AdministrativeArea", name: "Barcelona" },
          { "@type": "Country", name: "España" },
        ],
        brand: { "@id": siteIdentityIds.brand },
        logo: { "@id": siteIdentityIds.logo },
      },
      {
        "@type": "Brand",
        "@id": siteIdentityIds.brand,
        name: brandName,
        alternateName: brandAlternateName,
        url: siteOrigin,
        // Corporate brand profile explicitly confirmed by the owner.
        sameAs: officialProfiles.map(profile => profile.url),
        logo: { "@id": siteIdentityIds.logo },
      },
      {
        "@type": "ImageObject",
        "@id": siteIdentityIds.logo,
        url: `${siteOrigin}${brandAssets.logoImage.src}`,
        contentUrl: `${siteOrigin}${brandAssets.logoImage.src}`,
        width: brandAssets.logoImage.width,
        height: brandAssets.logoImage.height,
      },
    ],
  };
}

// JSON-LD is data, not executable code. Escape '<' so future content cannot
// terminate the script element or introduce HTML when serialized.
export function serializeStructuredData(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
