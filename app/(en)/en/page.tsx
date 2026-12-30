import { HomePage } from "@/components/HomePage";
import { homeMetadata } from "@/lib/seo";

export const metadata = homeMetadata("en");

export default function EnHome() {
  return <HomePage locale="en" />;
}
