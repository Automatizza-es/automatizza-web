import { brandAssets } from "./brand-assets";
import { privacyPolicy } from "../content/privacy";
import { languageInfo, locales } from "./i18n/routes";
import { siteOrigin } from "./seo";

// One identity for the whole domain, shared by all language homepages.
// Do not derive these IDs or the public logo from request/preview hosts.
export const siteIdentityIds = {
  website: `${siteOrigin}/#website`,
  organization: `${siteOrigin}/#organization`,
  brand: `${siteOrigin}/#brand`,
  logo: `${siteOrigin}/#logo`,
} as const;

export function siteIdentityStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": siteIdentityIds.website,
        name: "Automatizza",
        url: siteOrigin,
        inLanguage: locales.map(locale => languageInfo[locale].tag),
        publisher: { "@id": siteIdentityIds.organization },
        about: { "@id": siteIdentityIds.brand },
      },
      {
        "@type": "Organization",
        "@id": siteIdentityIds.organization,
        name: privacyPolicy.legalName,
        legalName: privacyPolicy.legalName,
        url: siteOrigin,
        email: privacyPolicy.rightsEmail,
        taxID: privacyPolicy.taxId,
        // Registered office supplied by the owner and published in the legal
        // notice; the test checks it against the approved full address.
        address: {
          "@type": "PostalAddress",
          streetAddress: "Calle Párroco Bartolomé Blanco, 46",
          postalCode: "14014",
          addressLocality: "Córdoba",
          addressCountry: "ES",
        },
        // Operational location of Automatizza, separate from the registered office.
        location: {
          "@type": "Place",
          name: "Automatizza · La Factory Coworking Castelldefels",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Av. Pineda, 2",
            postalCode: "08860",
            addressLocality: "Castelldefels",
            addressRegion: "Barcelona",
            addressCountry: "ES",
          },
        },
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
        name: "Automatizza",
        url: siteOrigin,
        // Corporate brand profile explicitly confirmed by the owner.
        sameAs: ["https://www.linkedin.com/company/automatizza-es/"],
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
