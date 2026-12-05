import { LegalPage, legal } from "@/components/sections/legal-page";
import { pageMetadata } from "@/components/seo/metadata";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata(
  legal.kvkk.title,
  legal.kvkk.intro,
  legal.kvkk.path,
);
export default function Page() {
  return <LegalPage kind="kvkk" />;
}
