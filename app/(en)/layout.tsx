import { RootDocument } from "@/components/RootDocument";
import { siteMetadata, siteViewport } from "@/lib/seo";

export const metadata = siteMetadata;
export const viewport = siteViewport;

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="en">{children}</RootDocument>;
}
