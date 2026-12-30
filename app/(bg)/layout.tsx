import { RootDocument } from "@/components/RootDocument";
import { siteMetadata, siteViewport } from "@/lib/seo";

export const metadata = siteMetadata;
export const viewport = siteViewport;

export default function BgLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="bg">{children}</RootDocument>;
}
