import Link from "next/link";
import { ArrowRight, ExternalLink, Info, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export function PageIntro({ title, description, icon: Icon }: { title: string; description: string; icon?: LucideIcon }) {
  return (
    <header className="page-intro">
      {Icon && <span className="icon-tile page-icon"><Icon size={22} strokeWidth={1.9} aria-hidden="true" /></span>}
      <h1>{title}</h1>
      <p>{description}</p>
    </header>
  );
}

export function SectionHeading({ title, description, href, action }: {
  title: string; description?: string; href?: string; action?: string;
}) {
  return (
    <div className="section-heading">
      <div><h2>{title}</h2>{description && <p>{description}</p>}</div>
      {href && action && <Link className="text-link" href={href}>{action}<ArrowRight size={16} aria-hidden="true" /></Link>}
    </div>
  );
}

export function ExternalAction({ href, children, solid = false }: { href: string; children: ReactNode; solid?: boolean }) {
  return (
    <a className={solid ? "button button-primary" : "button button-secondary"} href={href}
      target="_blank" rel="noopener noreferrer">
      {children}<ExternalLink size={15} aria-hidden="true" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function Callout({ children }: { children: ReactNode }) {
  return <div className="callout"><Info size={19} aria-hidden="true" /><div>{children}</div></div>;
}
