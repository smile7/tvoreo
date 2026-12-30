import { EMAIL, GITHUB_URL, LINKEDIN_URL, PHONE_TEL } from "@/lib/contact";
import { getDictionary, type Locale } from "@/lib/i18n";
import { LEGAL_COMPANY } from "@/lib/legal/company";
import { pageUrl, shareImageUrl, SITE_URL } from "@/lib/seo";

const STUDIO_ID = `${SITE_URL}/#studio`;
const FOUNDER_ID = `${SITE_URL}/#founder`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/* Само факти, които се виждат на сайта. Отзивите нарочно липсват: Google не допуска
   Review разметка за отзиви, които фирмата публикува сама за себе си. */
export function homeJsonLd(locale: Locale) {
  const dict = getDictionary(locale);
  const url = pageUrl("home", locale);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": STUDIO_ID,
        name: "Tvoreo",
        alternateName: "Творео",
        legalName: LEGAL_COMPANY.name,
        identifier: { "@type": "PropertyValue", propertyID: "ЕИК", value: LEGAL_COMPANY.uic },
        slogan: dict.jsonLd.slogan,
        description: dict.jsonLd.description,
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/brand/tvoreo-logo.svg`,
        image: shareImageUrl(locale),
        telephone: PHONE_TEL,
        email: EMAIL,
        founder: { "@id": FOUNDER_ID },
        address: { "@type": "PostalAddress", addressLocality: locale === "bg" ? "Русе" : "Ruse", addressCountry: "BG" },
        areaServed: [
          { "@type": "Country", name: locale === "bg" ? "България" : "Bulgaria" },
          { "@type": "Continent", name: locale === "bg" ? "Европа" : "Europe" },
        ],
        knowsLanguage: ["bg", "en"],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: PHONE_TEL,
          email: EMAIL,
          availableLanguage: ["bg", "en"],
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: dict.jsonLd.offerCatalogName,
          itemListElement: dict.services.tiles.map((tile) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: tile.title,
              description: tile.text,
              provider: { "@id": STUDIO_ID },
            },
          })),
        },
      },
      {
        "@type": "Person",
        "@id": FOUNDER_ID,
        name: dict.team.name,
        jobTitle: dict.team.role,
        image: `${SITE_URL}/team/silvena-miteva.jpg`,
        worksFor: { "@id": STUDIO_ID },
        sameAs: [LINKEDIN_URL, GITHUB_URL],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: `${SITE_URL}/`,
        name: "Tvoreo",
        alternateName: "Творео",
        inLanguage: ["bg", "en"],
        publisher: { "@id": STUDIO_ID },
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: dict.meta.title,
        description: dict.meta.description,
        inLanguage: locale,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": STUDIO_ID },
        primaryImageOfPage: { "@type": "ImageObject", url: shareImageUrl(locale), width: 1200, height: 630 },
      },
      {
        "@type": "CreativeWork",
        name: dict.work.featuredTitle,
        description: dict.work.featuredText,
        url: "https://all4ruse.com",
        creator: { "@id": STUDIO_ID },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#vaprosi`,
        inLanguage: locale,
        isPartOf: { "@id": `${url}#webpage` },
        mainEntity: dict.faq.items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}
