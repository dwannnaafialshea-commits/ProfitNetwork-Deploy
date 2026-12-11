import type { Metadata } from "next";
import { Compass } from "lucide-react";
import { Callout, PageIntro } from "@/components/ui";
import { Reader, ContinueTo } from "@/components/reader";
import { sections } from "@/lib/content";

export const metadata: Metadata = { title: "Start Here" };

export default function StartPage() {
  return (
    <>
      <PageIntro title="Start Here" description="Learn how to choose products, set your prices, and publish your first listing." icon={Compass} />
      <Reader sections={sections.start} notes={{
        why: <Callout>The original guide reports different library totals across sections. Check each collection for the assets and licenses it includes.</Callout>,
        pricing: <Callout>The source’s revenue examples omit sales volume and other assumptions. Treat the figures as illustrative examples.</Callout>,
      }} />
      <ContinueTo title="7-Day Roadmap" href="/roadmap" description="Put the beginner guidance into practice over your first week." />
    </>
  );
}
