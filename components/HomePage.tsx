import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Proof } from "@/components/Proof";
import { Services } from "@/components/Services";
import { Work } from "@/components/Work";
import { WhyCode } from "@/components/WhyCode";
import { Process } from "@/components/Process";
import { Estimator } from "@/components/Estimator";
import { Tiers } from "@/components/Tiers";
import { Team } from "@/components/Team";
import { Reviews } from "@/components/Reviews";
import { Faq } from "@/components/Faq";
import { Cta } from "@/components/Cta";
import { Footer } from "@/components/Footer";
import { LoadBadge } from "@/components/LoadBadge";
import { Interactions } from "@/components/Interactions";
import { LocaleProvider } from "@/components/i18n/LocaleProvider";
import { getDictionary, type Locale } from "@/lib/i18n";

export function HomePage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": "https://tvoreo.com/#studio",
        name: "Tvoreo",
        alternateName: locale === "bg" ? "Творео" : "Tvoreo",
        slogan: dict.jsonLd.slogan,
        description: dict.jsonLd.description,
        url: "https://tvoreo.com",
        logo: "https://tvoreo.com/brand/tvoreo-logo.svg",
        founder: { "@type": "Person", name: locale === "bg" ? "Силвена Митева" : "Silvena Miteva" },
        address: { "@type": "PostalAddress", addressLocality: "Ruse", addressCountry: "BG" },
        areaServed: ["BG", "EU"],
        knowsLanguage: ["bg", "en"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: dict.jsonLd.offerCatalogName,
          itemListElement: dict.jsonLd.services.map((name) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `https://tvoreo.com${dict.path === "/" ? "" : dict.path}#website`,
        url: `https://tvoreo.com${dict.path === "/" ? "" : dict.path}`,
        name: "Tvoreo",
        inLanguage: dict.jsonLd.inLanguage,
        publisher: { "@id": "https://tvoreo.com/#studio" },
      },
      {
        "@type": "FAQPage",
        mainEntity: dict.faq.items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <LocaleProvider dict={dict}>
      <Header />
      <main id="main">
        <span id="top" />
        <Hero />
        <Proof />
        <Services />
        <Work />
        <WhyCode />
        <Process />
        <Estimator />
        <Tiers />
        <Team />
        <Reviews />
        <Faq />
        <Cta />
      </main>
      <Footer />
      <LoadBadge />
      <Interactions />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </LocaleProvider>
  );
}