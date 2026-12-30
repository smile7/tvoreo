import { LegalPage, legalMetadata } from "@/components/LegalPage";

export const metadata = legalMetadata({
  locale: "en",
  path: "/en/privacy",
  title: "Privacy Policy | Tvoreo",
  description: "How Tvoreo processes personal data when you visit tvoreo.com or send an inquiry.",
});

export default function Page() {
  return (
    <LegalPage locale="en" file="en-privacy.md" path="/en/privacy" otherPath="/poveritelnost" homePath="/en" />
  );
}