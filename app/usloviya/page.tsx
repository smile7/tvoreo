import { LegalPage, legalMetadata } from "@/components/LegalPage";

export const metadata = legalMetadata({
  locale: "bg",
  path: "/usloviya",
  title: "Условия за ползване | Tvoreo",
  description: "Условия за ползване на tvoreo.com и информация за доставчика ЕС ТИ ЕС 2017.",
});

export default function Page() {
  return (
    <LegalPage locale="bg" file="bg-usloviya.md" path="/usloviya" otherPath="/en/terms" homePath="/" />
  );
}