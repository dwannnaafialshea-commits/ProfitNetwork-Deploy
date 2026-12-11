import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import { PageIntro, SectionHeading } from "@/components/ui";
import { ResourceGrid, ResourceRow } from "@/components/resource-card";
import { resources } from "@/lib/content";

export const metadata: Metadata = { title: "AI Tools & Marketing" };

export default function ToolsPage() {
  const tools = resources.filter((resource) => resource.tool);
  return <>
    <PageIntro title="AI Tools & Marketing" description="Open AI apps for research and writing, and use the original worksheets to plan your launch." icon={Sparkles} />
    <ResourceGrid resources={tools.filter(({ type }) => type === "AI App")} />
    <section className="dashboard-section">
      <SectionHeading title="Marketing resources" description="Plan product listings, promotional content, and campaigns." />
      <ResourceGrid resources={tools.filter(({ type }) => type !== "AI App")} />
      <div className="resource-list">
        {resources.filter(({ kit }) => kit).map((resource) => <ResourceRow key={resource.id} resource={resource} />)}
      </div>
    </section>
  </>;
}
