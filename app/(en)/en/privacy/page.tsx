import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "en",
  page: "privacy",
  title: "Privacy Policy | Tvoreo",
  description: "How Tvoreo processes personal data when you visit tvoreo.com or send an inquiry.",
});

export default function Page() {
  return <LegalPage locale="en" page="privacy" file="en-privacy.md" />;
}