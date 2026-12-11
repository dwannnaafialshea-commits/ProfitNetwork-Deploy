import Link from "next/link";
import { ArrowRight, Compass, FolderOpen, GraduationCap, Layers3, LibraryBig, Plus, Route, Sparkles } from "lucide-react";
import { PageIntro, SectionHeading } from "@/components/ui";
import { ResourceGrid, ResourceRow } from "@/components/resource-card";
import { resourcesIn } from "@/lib/content";

const shortcuts = [
  { label: "Start Here", description: "Learn the basics of selling digital products.", href: "/start-here", icon: Compass, tone: "blue" },
  { label: "7-Day Roadmap", description: "Plan your first week, from niche to launch.", href: "/roadmap", icon: Route, tone: "violet" },
  { label: "Digital Product University", description: "Follow the 25-lesson course.", href: "/university", icon: GraduationCap, tone: "green" },
  { label: "Product Library", description: "Browse products, templates, and guides.", href: "/product-library", icon: LibraryBig, tone: "amber" },
];

export default function OverviewPage() {
  const collections = resourcesIn("library").slice(0, 3);
  const featuredBonuses = resourcesIn("bonus").filter(({ id }) => id === "digital-product-ideas" || id === "marketing-power-kit");

  return (
    <>
      <PageIntro title="Overview" description="Pick up a guide or find the resources for your next launch." />
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h2 id="hero-title">Build your digital empire.</h2>
          <p>Your all-in-one workspace for learning, discovering digital products, and building your online business.</p>
          <Link className="button hero-button" href="/start-here">Get Started<ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-orbit hero-orbit-outer" /><div className="hero-orbit hero-orbit-inner" />
          <div className="hero-stack hero-stack-back" /><div className="hero-stack hero-stack-middle" />
          <div className="hero-stack hero-stack-main"><Layers3 strokeWidth={1.35} /></div>
          <div className="hero-mini hero-folder"><FolderOpen size={24} strokeWidth={1.5} /></div>
          <div className="hero-mini hero-spark"><Sparkles size={22} strokeWidth={1.5} /></div>
          <Plus className="hero-plus plus-top" size={17} /><Plus className="hero-plus plus-bottom" size={14} />
        </div>
      </section>

      <section className="dashboard-section" aria-label="Quick access">
        <SectionHeading title="Quick access" />
        <div className="quick-grid">
          {shortcuts.map(({ label, description, href, icon: Icon, tone }) => (
            <Link href={href} key={href} className="quick-card">
              <div className="quick-card-top">
                <span className={"icon-tile tone-" + tone}><Icon size={21} strokeWidth={1.8} aria-hidden="true" /></span>
                <ArrowRight size={16} className="quick-arrow" aria-hidden="true" />
              </div>
              <h3>{label}</h3><p>{description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="dashboard-section" aria-label="Product collections">
        <SectionHeading title="Product collections" description="Find an asset to customize for your own digital business."
          href="/product-library" action="View All Products" />
        <ResourceGrid resources={collections} />
      </section>

      <section className="dashboard-section" aria-label="Bonus resources">
        <SectionHeading title="Bonus resources" href="/bonuses" action="Explore Bonuses" />
        <div className="dashboard-bonuses">
          {featuredBonuses.map((resource) => <ResourceRow key={resource.id} resource={resource} />)}
        </div>
      </section>
    </>
  );
}
