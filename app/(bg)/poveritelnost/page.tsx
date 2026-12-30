import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "bg",
  page: "privacy",
  title: "Политика за поверителност | Tvoreo",
  description: "Как Tvoreo обработва лични данни при посещение на tvoreo.com и изпращане на запитвания.",
});

export default function Page() {
  return <LegalPage locale="bg" page="privacy" file="bg-poveritelnost.md" />;
}