import { HomePage } from "@/components/HomePage";
import { homeMetadata } from "@/lib/seo";

export const metadata = homeMetadata("bg");

export default function Home() {
  return <HomePage locale="bg" />;
}
