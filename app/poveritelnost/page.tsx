import { LegalPage, legalMetadata } from "@/components/LegalPage";

export const metadata = legalMetadata({
  locale: "bg",
  path: "/poveritelnost",
  title: "Политика за поверителност | Tvoreo",
  description: "Как Tvoreo обработва лични данни при посещение на tvoreo.com и изпращане на запитвания.",
});

export default function Page() {
  return (
    <LegalPage locale="bg" file="bg-poveritelnost.md" path="/poveritelnost" otherPath="/en/privacy" homePath="/" />
  );
}