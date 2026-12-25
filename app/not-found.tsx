import type { Metadata } from "next";
import SiteChrome from "@/components/SiteChrome";
import PageHeader from "@/components/PageHeader";
import ButtonLink from "@/components/ButtonLink";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <SiteChrome>
      <PageHeader
        eyebrow="404"
        title="Page not found."
        lead="This address doesn't map to anything on the site. It may have moved, or the link may be mistyped."
      >
        <ButtonLink href="/" className="mb-24 mt-8">
          Back to home
        </ButtonLink>
      </PageHeader>
    </SiteChrome>
  );
}
