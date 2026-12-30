import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "en",
  page: "terms",
  title: "Terms of Use | Tvoreo",
  description: "Terms of use for tvoreo.com and provider information for ES TI ES 2017.",
});

export default function Page() {
  return <LegalPage locale="en" page="terms" file="en-terms.md" />;
}