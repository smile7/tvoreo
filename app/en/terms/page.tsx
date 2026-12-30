import { LegalPage, legalMetadata } from "@/components/LegalPage";

export const metadata = legalMetadata({
  locale: "en",
  path: "/en/terms",
  title: "Terms of Use | Tvoreo",
  description: "Terms of use for tvoreo.com and provider information for ES TI ES 2017.",
});

export default function Page() {
  return (
    <LegalPage locale="en" file="en-terms.md" path="/en/terms" otherPath="/usloviya" homePath="/en" />
  );
}