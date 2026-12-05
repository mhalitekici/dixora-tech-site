import { LegalPage, legal } from "@/components/sections/legal-page";
import { pageMetadata } from "@/components/seo/metadata";

export const metadata = pageMetadata(
  legal.cookie.title,
  legal.cookie.intro,
  legal.cookie.path,
);
export default function Page() {
  return <LegalPage kind="cookie" />;
}
