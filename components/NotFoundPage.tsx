import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Interactions } from "@/components/Interactions";
import { LocaleProvider } from "@/components/i18n/LocaleProvider";
import { getDictionary, type Locale } from "@/lib/i18n";

export function NotFoundPage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const n = dict.notFound;

  return (
    <LocaleProvider dict={dict}>
      <Header />
      <main id="main" className="legal-page">
        <div className="wrap legal-wrap">
          <p className="kicker">404</p>
          <h1 className="h2">{n.title}</h1>
          <p className="sec-lede">{n.text}</p>
          <p className="not-found-cta">
            <a className="btn btn-primary" href={dict.homePath}>
              {n.home}
            </a>
          </p>
        </div>
      </main>
      <Footer />
      <Interactions />
    </LocaleProvider>
  );
}
