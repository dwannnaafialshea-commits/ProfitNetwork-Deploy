"use client";

import { useState } from "react";
import Image from "next/image";
import { FileText, Folder, Search, X } from "lucide-react";
import { ExternalAction } from "@/components/ui";
import type { CatalogEntry } from "@/lib/native-content";
import { searchContent } from "@/lib/search";

const pageSize = 15;

export function CatalogBrowser({ items }: { items: CatalogEntry[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [limit, setLimit] = useState(pageSize);
  const categories = [...new Set(items.flatMap((item) => item.categories))].sort();
  const filtered = items.filter((item) => !category || item.categories.includes(category));
  const matches = searchContent(filtered.map((item) => ({
    ...item, category: item.categories.join(" "), href: item.url ?? "", keywords: item.license,
  })), query);
  const displayed = matches.slice(0, limit);

  return <>
    <div className="library-tools catalog-filters">
      <div className="library-search">
        <Search size={17} aria-hidden="true" />
        <input type="search" aria-label="Search catalog" placeholder="Search by name, category, or license..."
          value={query} onChange={(event) => { setQuery(event.target.value); setLimit(pageSize); }} />
        {query && <button type="button" className="icon-button" aria-label="Clear catalog search"
          onClick={() => { setQuery(""); setLimit(pageSize); }}><X size={15} /></button>}
      </div>
      <select className="catalog-select" value={category} aria-label="Filter catalog by category"
        onChange={(event) => { setCategory(event.target.value); setLimit(pageSize); }}>
        <option value="">All categories</option>
        {categories.map((name) => <option key={name} value={name}>{name}</option>)}
      </select>
    </div>
    <p className="result-count" aria-live="polite">Showing {displayed.length} of {matches.length} matching items</p>
    {!matches.length && <div className="empty-state"><h3>No matching items</h3><p>Try a different keyword or category.</p></div>}
    <div className="catalog-grid">
      {displayed.map(({ id, title, categories, image, provider, url, alternateUrl, license, licenseUrl }) => (
        <article key={id} className="catalog-item">
          {image && <div className="catalog-cover"><Image src={image.src} alt="" fill
            sizes="(max-width: 640px) 85vw, (max-width: 1100px) 37vw, 290px" /></div>}
          <div className="catalog-copy">
            <div className="resource-meta"><span>{license}</span>{provider && <span>{provider}</span>}</div>
            <h3>{title}</h3>
            <p>{categories.join(" · ")}</p>
            <div className="catalog-actions">
              {url ? <ExternalAction href={url}>
                {provider === "Notion" ? "Open on Notion" : "Open Asset"}
              </ExternalAction> : <span className="catalog-unavailable"><Folder size={15} aria-hidden="true" />Access link unavailable</span>}
              {alternateUrl && <ExternalAction href={alternateUrl}>Alternative</ExternalAction>}
              {licenseUrl && <a className="text-link" href={licenseUrl} target="_blank" rel="noopener noreferrer">
                <FileText size={15} aria-hidden="true" />License<span className="sr-only"> (opens in a new tab)</span>
              </a>}
            </div>
          </div>
        </article>
      ))}
    </div>
    {displayed.length < matches.length && <button type="button" className="button button-secondary catalog-more"
      onClick={() => setLimit(limit + pageSize)}>Show more items</button>}
  </>;
}
