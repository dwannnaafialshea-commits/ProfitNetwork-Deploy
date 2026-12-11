import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowLeft, FileText } from "lucide-react";
import { ExternalAction, Callout, SectionHeading } from "@/components/ui";
import { Markdown } from "@/components/markdown";
import { resourceAction } from "@/components/resource-card";
import { CatalogBrowser } from "@/components/catalog-browser";
import { ReadingCollection } from "@/components/native-reading";
import { resources } from "@/lib/content";
import { destinationByGroup } from "@/lib/navigation";
import { nativeCatalogs, nativeDocuments } from "@/lib/native-content";

type Props = { params: Promise<{ slug: string }> };

const details = resources.filter(({ group }) => group === "library" || group === "bonus");
export const dynamicParams = false;

export function generateStaticParams() {
  return details.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const resource = details.find(({ id }) => id === slug);
  return { title: resource?.title ?? "Resource unavailable" };
}

export default async function ResourcePage({ params }: Props) {
  const { slug } = await params;
  const resource = details.find(({ id }) => id === slug);
  if (!resource) notFound();
  const group = resource.nativeCollection;

  return (
    <>
      <Link className="text-link back-link" href={destinationByGroup[resource.group]}>
        <ArrowLeft size={16} aria-hidden="true" />Back to {resource.group === "library" ? "Product Library" : "Bonuses"}
      </Link>
      <div className="page-intro detail-intro">
        <div className="resource-meta"><span>{resource.category}</span><span>{resource.type}</span></div>
        <h1>{resource.title}</h1>
        <p>{resource.description}</p>
      </div>
      <section className={"detail-panel" + (resource.image ? "" : " detail-no-image")}>
        {resource.image && <div className="detail-art"><Image src={resource.image.src} alt={resource.image.alt}
          width={resource.image.width} height={resource.image.height} sizes="(max-width: 800px) 90vw, 550px" preload /></div>}
        <div className="detail-copy">
          <h2>About this resource</h2>
          {resource.note && <Callout>{resource.note}</Callout>}
          <Markdown>{resource.markdown}</Markdown>
          {group ? <a className="button button-primary" href="#collection-items">Browse Collection<ArrowDown size={16} aria-hidden="true" /></a>
            : resource.url && <>
              <ExternalAction href={resource.url} solid>{resourceAction(resource)}</ExternalAction>
              <p className="access-note">Opens in {resource.provider}. Access depends on the destination’s permissions.</p>
            </>}
        </div>
      </section>
      {group && <section className="dashboard-section" id="collection-items">
        <SectionHeading title={group === "ebooks" ? "Ebook gallery" : group === "ideas" ? "Ideas by niche" : "Product catalog"} />
        {group === "special" && <p className="catalog-doc">
          <a href={nativeDocuments.special} className="text-link" target="_blank" rel="noopener noreferrer">
            <FileText size={16} aria-hidden="true" />View the original collection license (PDF)
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>}
        {(group === "creator" || group === "special") && <CatalogBrowser items={nativeCatalogs[group]} />}
        {(group === "ebooks" || group === "ideas") && <ReadingCollection group={group} />}
      </section>}
    </>
  );
}
