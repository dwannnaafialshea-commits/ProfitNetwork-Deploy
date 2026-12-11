import type { Metadata } from "next";
import { FileText, ShieldCheck } from "lucide-react";
import { Callout, PageIntro } from "@/components/ui";
import { Reader } from "@/components/reader";
import { ResourceRow } from "@/components/resource-card";
import { Markdown } from "@/components/markdown";
import { resourcesIn, sections } from "@/lib/content";
import { nativeDocuments } from "@/lib/native-content";

export const metadata: Metadata = { title: "FAQ & Licensing" };

export default function LicensingPage() {
  const [faq, masterkit, canva] = resourcesIn("licensing");
  return <>
    <PageIntro title="FAQ & Licensing" description="Find the original license documents and check which uses each resource permits." icon={ShieldCheck} />
    <Reader sections={sections.licensing} notes={{
      "license-status": <Callout>Check the license attached to each product before editing, reselling, or bundling it. The original summary uses multiple license types.</Callout>,
      disclaimer: <Callout>The supplied contact instructions refer to email. The export did not include a support address.</Callout>,
    }}>
      <section className="reading-section">
        <h2>{faq.title}</h2>
        <Markdown>{faq.markdown}</Markdown>
        <ResourceRow resource={faq} label="Open FAQ & License Terms" />
      </section>
      <section className="reading-section">
        <h2>{masterkit.title}</h2>
        <Markdown>{masterkit.markdown}</Markdown>
        <div className="stacked-rows">
          <ResourceRow resource={masterkit} label="License Access" />
          <ResourceRow resource={canva} />
        </div>
      </section>
      <section className="reading-section">
        <h2>License PDFs from the exports</h2>
        <div className="stacked-rows">
          {[
            [nativeDocuments.university, "University · PRODIGI PLR + MRR Licence (2026)"],
            [nativeDocuments.special, "Special Edition · PRODIGI U-PLR Licence"],
          ].map(([href, title]) => (
            <a className="resource-row" href={href} key={href} target="_blank" rel="noopener noreferrer">
              <span className="icon-tile"><FileText size={19} aria-hidden="true" /></span>
              <span className="resource-row-copy"><strong>{title}</strong><small>Original PDF · Opens in a new tab</small></span>
            </a>
          ))}
        </div>
      </section>
    </Reader>
  </>;
}
