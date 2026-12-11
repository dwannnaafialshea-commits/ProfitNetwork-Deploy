import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, FileText, FolderOpen, Sparkles } from "lucide-react";
import { resourceHref, type Resource } from "@/lib/resource";
import { ExternalAction } from "@/components/ui";

export function resourceAction(resource: Resource) {
  if (resource.label) return resource.label;
  if (resource.group === "university") return "View Course";
  if (resource.type === "AI App") return "Open Tool";
  if (resource.group === "library") return "Explore Collection";
  if (resource.type === "Ebook" || resource.type === "Training Guide") return "Open Guide";
  return "Access Resource";
}

export function ResourceCard({ resource }: { resource: Resource }) {
  return (
    <article className="resource-card">
      {resource.image && (
        <Link className="resource-cover" href={resourceHref(resource)} tabIndex={-1} aria-hidden="true">
          <Image src={resource.image.src} alt="" fill sizes="(max-width: 600px) 85vw, (max-width: 1150px) 36vw, 320px" />
        </Link>
      )}
      <div className="resource-card-body">
        {!resource.image && <span className="icon-tile compact-tile"><FolderOpen size={20} aria-hidden="true" /></span>}
        <div className="resource-meta"><span>{resource.category}</span><span>{resource.type}</span></div>
        <h3><Link href={resourceHref(resource)}>{resource.title}</Link></h3>
        <p>{resource.description}</p>
        <div className="card-actions">{resource.nativeCollection ? (
          <Link href={resourceHref(resource)} className="button button-secondary">
            Explore Collection<ArrowRight size={15} aria-hidden="true" />
          </Link>
        ) : resource.url && <ExternalAction href={resource.url}>{resourceAction(resource)}</ExternalAction>}</div>
      </div>
    </article>
  );
}

export function ResourceGrid({ resources }: { resources: Resource[] }) {
  return <div className="resource-grid">{resources.map((resource) => <ResourceCard key={resource.id} resource={resource} />)}</div>;
}

export function ResourceRow({ resource, label }: { resource: Resource; label?: string }) {
  const Icon = resource.type === "AI App" ? Sparkles : FileText;
  const row = <>
    <span className="icon-tile"><Icon size={19} aria-hidden="true" /></span>
    <span className="resource-row-copy">
      <strong>{label ?? resource.title}</strong><small>{resource.provider} · {resource.type}</small>
    </span>
  </>;
  if (resource.nativeCollection) {
    return <Link id={resource.id} href={resourceHref(resource)} className="resource-row">
      {row}<ArrowRight size={16} aria-hidden="true" />
    </Link>;
  }
  if (!resource.url) return null;
  return (
    <a className="resource-row" id={resource.id} href={resource.url} target="_blank" rel="noopener noreferrer">
      {row}
      <ExternalLink size={16} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
