"use client";

import { useState } from "react";
import { LibraryBig, Search, X } from "lucide-react";
import { ResourceGrid } from "@/components/resource-card";
import { searchContent } from "@/lib/search";
import { resourceHref, type Resource } from "@/lib/resource";

export function Library({ resources }: { resources: Resource[] }) {
  const [category, setCategory] = useState("");
  const [query, setQuery] = useState("");
  const categories = [...new Set(resources.map((resource) => resource.category))];
  const items = resources
    .filter((resource) => !category || resource.category === category)
    .map((resource) => ({
      ...resource,
      href: resourceHref(resource),
      keywords: resource.type + " " + resource.markdown,
    }));
  const results = searchContent(items, query);

  function clearFilters() {
    setCategory("");
    setQuery("");
  }

  return (
    <>
      <div className="library-tools">
        <div className="filters" role="group" aria-label="Filter product collections by category">
          {["", ...categories].map((name) => (
            <button type="button" className="filter-button" key={name} aria-pressed={category === name}
              onClick={() => setCategory(name)}>{name || "All collections"}</button>
          ))}
        </div>
        <div className="library-search">
          <Search size={17} aria-hidden="true" />
          <input type="search" aria-label="Search product library" placeholder="Search collections..."
            value={query} onChange={(event) => setQuery(event.target.value)} />
          {query && <button type="button" className="icon-button" aria-label="Clear library search" onClick={() => setQuery("")}><X size={15} /></button>}
        </div>
      </div>
      <p className="result-count" aria-live="polite">{results.length} {results.length === 1 ? "collection" : "collections"}</p>
      {results.length ? <ResourceGrid resources={results} /> : (
        <div className="empty-state">
          <span className="icon-tile"><LibraryBig size={24} aria-hidden="true" /></span>
          <h2>No collections found</h2><p>Try another keyword or clear the category filter.</p>
          <button type="button" className="button button-secondary" onClick={clearFilters}>Clear filters</button>
        </div>
      )}
    </>
  );
}
