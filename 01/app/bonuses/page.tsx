import type { Metadata } from "next";
import { Gift } from "lucide-react";
import { PageIntro, SectionHeading } from "@/components/ui";
import { ResourceGrid, ResourceRow } from "@/components/resource-card";
import { Markdown } from "@/components/markdown";
import { resourcesIn } from "@/lib/content";

export const metadata: Metadata = { title: "Bonuses" };

export default function BonusesPage() {
  const bonuses = resourcesIn("bonus");
  return <>
    <PageIntro title="Bonuses" description="Find extra guides, product ideas, and tools for your digital business." icon={Gift} />
    <ResourceGrid resources={bonuses.filter(({ image }) => image)} />
    {bonuses.filter(({ image }) => !image).map((resource) => (
      <section key={resource.id} className="dashboard-section">
        <SectionHeading title="Additional bonuses" />
        <div className="reading-section"><Markdown>{resource.markdown}</Markdown><ResourceRow resource={resource} /></div>
      </section>
    ))}
  </>;
}
