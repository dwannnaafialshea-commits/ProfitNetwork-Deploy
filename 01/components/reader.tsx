import Link from "next/link";
import { ArrowRight, List } from "lucide-react";
import type { ReactNode } from "react";
import type { Section } from "@/lib/content";
import { Markdown } from "@/components/markdown";

export function Reader({ sections, notes, children }: {
  sections: Section[];
  notes?: Record<string, ReactNode>;
  children?: ReactNode;
}) {
  return (
    <div className="reading-layout">
      <div className="reading-main">
        {children}
        {sections.map((section) => (
          <section id={section.id} key={section.id} className={"reading-section" + (section.variant ? " reading-intro" : "")}>
            <h2>{section.title}</h2>
            {notes?.[section.id]}
            <Markdown>{section.markdown}</Markdown>
          </section>
        ))}
      </div>
      <aside className="reading-nav">
        <nav aria-label="On this page">
          <h2><List size={17} aria-hidden="true" />On this page</h2>
          {sections.map(({ id, title }) => <a key={id} href={"#" + id}>{title}</a>)}
        </nav>
      </aside>
    </div>
  );
}

export function ContinueTo({ href, title, description }: { href: string; title: string; description: string }) {
  return <Link href={href} className="continue-link">
    <span><small>Up next</small><strong>{title}</strong><span>{description}</span></span>
    <ArrowRight size={21} aria-hidden="true" />
  </Link>;
}
