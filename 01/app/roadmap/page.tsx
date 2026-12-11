import type { Metadata } from "next";
import { ChevronDown, Route } from "lucide-react";
import { PageIntro } from "@/components/ui";
import { Markdown } from "@/components/markdown";
import { ContinueTo } from "@/components/reader";
import { sections } from "@/lib/content";

export const metadata: Metadata = { title: "7-Day Roadmap" };

export default function RoadmapPage() {
  const [intro, ...rest] = sections.roadmap;
  const days = rest.filter(({ day }) => day);

  return (
    <>
      <PageIntro title="7-Day Roadmap" description="Go from choosing a niche to learning from real market feedback in your first week." icon={Route} />
      <div className="roadmap-layout">
        <section id={intro.id} className="reading-section reading-intro"><h2>{intro.title}</h2><Markdown>{intro.markdown}</Markdown></section>
        <div className="timeline">
          {days.map(({ id, day, title, markdown }, index) => (
            <details className="timeline-card" id={id} key={id} open={index === 0}>
              <summary><span className="day-label">{day}</span><span>{title}</span><ChevronDown size={19} aria-hidden="true" /></summary>
              <Markdown>{markdown}</Markdown>
            </details>
          ))}
        </div>
        {rest.filter(({ day }) => !day).map(({ id, title, markdown }) => (
          <section id={id} key={id} className="reading-section"><h2>{title}</h2><Markdown>{markdown}</Markdown></section>
        ))}
      </div>
      <ContinueTo title="Digital Product University" href="/university" description="Continue with the complete course on Notion." />
    </>
  );
}
