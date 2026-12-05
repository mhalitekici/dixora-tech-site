import { LegalPage, legal } from "@/components/sections/legal-page";
import { pageMetadata } from "@/components/seo/metadata";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata(
  legal.privacy.title,
  legal.privacy.intro,
  legal.privacy.path,
);
export default function Page() {
  return <LegalPage kind="privacy" />;
}
