"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronRight, CircleHelp, FileText, Layers3, Menu, Search, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { navigation } from "@/lib/navigation";
import { searchContent, type SearchEntry } from "@/lib/search";

const navLinks = navigation.flatMap(({ links }) => links);

function Brand({ close }: { close?: () => void }) {
  return (
    <Link className="brand" href="/" onClick={close}>
      <span className="brand-icon"><Layers3 size={22} strokeWidth={2.25} aria-hidden="true" /></span>
      <span><strong>ProfitNetwork</strong><small>Member Workspace</small></span>
    </Link>
  );
}

function Navigation({ active, close }: { active: string; close?: () => void }) {
  return (
    <>
      <nav className="side-nav" aria-label="Main navigation">
        {navigation.map(({ label, links }) => (
          <div key={label} className="nav-group">
            <p>{label}</p>
            {links.map(({ title, href, icon: Icon }) => (
              <Link className="nav-link" href={href} key={href} onClick={close}
                aria-current={active === href ? "page" : undefined}>
                <Icon size={18} strokeWidth={1.85} aria-hidden="true" />
                <span>{title}</span>
              </Link>
            ))}
          </div>
        ))}
      </nav>
      <div className="sidebar-footer">
        <Link href="/faq-licensing#disclaimer" onClick={close} className="support-link">
          <CircleHelp size={18} aria-hidden="true" />
          <span>Help & support</span>
          <ChevronRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </>
  );
}

export function Shell({ children, index }: { children: ReactNode; index: SearchEntry[] }) {
  const pathname = usePathname();
  const detail = index.find((entry) => entry.href === pathname && pathname.startsWith("/resources/"));
  const active = detail?.area ?? (pathname.startsWith("/university/") ? "/university" : pathname);
  const page = navLinks.find(({ href }) => href === active);
  const menu = useRef<HTMLDialogElement>(null);
  const search = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const matches = searchContent(index, query);
  const displayed = query.trim()
    ? matches
    : navLinks.filter(({ href }) => href !== "/").slice(0, 5).map(({ title, href }) => ({
      title, href, category: "Workspace", description: undefined,
    }));

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      const fromField = event.target instanceof Element && event.target.closest("input, textarea, select, [contenteditable]");
      const shortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      if (!shortcut && (event.key !== "/" || fromField || menu.current?.open)) return;
      event.preventDefault();
      if (!search.current?.open) search.current?.showModal();
      input.current?.focus();
    }
    document.addEventListener("keydown", handleShortcut);
    return () => document.removeEventListener("keydown", handleShortcut);
  }, []);

  function closeSearch() {
    search.current?.close();
    setQuery("");
  }

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="workspace">
        <aside className="sidebar">
          <Brand />
          <Navigation active={active} />
        </aside>
        <div className="workspace-main">
          <header className="topbar">
            <div className="topbar-inner">
              <div className="breadcrumb">
                <button type="button" className="menu-trigger icon-button" aria-label="Open navigation"
                  onClick={() => menu.current?.showModal()}><Menu size={21} /></button>
                {page?.icon && <page.icon size={17} className="breadcrumb-icon" aria-hidden="true" />}
                {detail ? <>
                  <Link href={active}>{page?.title}</Link><ChevronRight size={14} aria-hidden="true" /><span>Resource details</span>
                </> : pathname.startsWith("/university/") ? <>
                  <Link href="/university">University</Link><ChevronRight size={14} aria-hidden="true" /><span>Lesson</span>
                </> : <span>{page?.title ?? "Member area"}</span>}
              </div>
              <button className="search-trigger" type="button" aria-label="Search products, guides, and resources"
                onClick={() => { search.current?.showModal(); input.current?.focus(); }}>
                <Search size={17} aria-hidden="true" /><span>Search resources...</span><kbd title="Ctrl+K or Command+K">Ctrl K</kbd>
              </button>
            </div>
          </header>
          <main id="main" tabIndex={-1} className="main-content">{children}</main>
        </div>
      </div>

      <dialog ref={menu} className="mobile-drawer" aria-label="Navigation"
        onClick={(event) => { if (event.target === event.currentTarget) menu.current?.close(); }}>
        <div className="drawer-content">
          <div className="drawer-header">
            <Brand close={() => menu.current?.close()} />
            <button type="button" className="icon-button" aria-label="Close navigation" onClick={() => menu.current?.close()}><X size={20} /></button>
          </div>
          <Navigation active={active} close={() => menu.current?.close()} />
        </div>
      </dialog>

      <dialog ref={search} className="search-dialog" aria-label="Search member resources"
        onClose={() => setQuery("")}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            closeSearch();
          }
        }}
        onClick={(event) => { if (event.target === event.currentTarget) closeSearch(); }}>
        <div className="search-panel">
          <div className="search-field">
            <Search size={22} aria-hidden="true" />
            <input type="search" ref={input} aria-label="Search member resources" placeholder="Search products, guides, and tools..."
              value={query} onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "ArrowDown") {
                  event.preventDefault();
                  search.current?.querySelector<HTMLElement>(".search-result")?.focus();
                }
              }} />
            <button type="button" className="icon-button" aria-label="Close search" onClick={closeSearch}><X size={19} /></button>
          </div>
          <div className="search-results">
            <p className="micro-label" aria-live="polite">{query.trim()
              ? "Results (" + matches.length + ")"
              : "Jump to a page"}</p>
            {!displayed.length && <p className="empty-search">No resources match your search. Try a different keyword.</p>}
            {displayed.map(({ title, href, category, description }) => (
              <Link href={href} className="search-result" key={title + href} onClick={closeSearch}>
                <FileText size={17} aria-hidden="true" />
                <div><strong>{title}</strong><small>{description ?? category}</small></div>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}
