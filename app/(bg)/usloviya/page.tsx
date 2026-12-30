import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  locale: "bg",
  page: "terms",
  title: "Условия за ползване | Tvoreo",
  description: "Условия за ползване на tvoreo.com и информация за доставчика ЕС ТИ ЕС 2017.",
});

export default function Page() {
  return <LegalPage locale="bg" page="terms" file="bg-usloviya.md" />;
}