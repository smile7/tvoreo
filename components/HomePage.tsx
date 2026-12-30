import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Proof } from "@/components/Proof";
import { Services } from "@/components/Services";
import { Work } from "@/components/Work";
import { WhyCode } from "@/components/WhyCode";
import { Process } from "@/components/Process";
import { Estimator } from "@/components/Estimator";
import { Help } from "@/components/Help";
import { Team } from "@/components/Team";
import { Reviews } from "@/components/Reviews";
import { Faq } from "@/components/Faq";
import { Cta } from "@/components/Cta";
import { Footer } from "@/components/Footer";
import { LoadBadge } from "@/components/LoadBadge";
import { Interactions } from "@/components/Interactions";
import { LocaleProvider } from "@/components/i18n/LocaleProvider";
import { getDictionary, type Locale } from "@/lib/i18n";
import { homeJsonLd } from "@/lib/structured-data";

export function HomePage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  // "<" се екранира, за да не може текст от речника да затвори script тага.
  const jsonLd = JSON.stringify(homeJsonLd(locale)).replace(/</g, "\\u003c");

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
        <Help />
        <Team />
        <Reviews />
        <Faq />
        <Cta />
      </main>
      <Footer />
      <LoadBadge />
      <Interactions />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
    </LocaleProvider>
  );
}