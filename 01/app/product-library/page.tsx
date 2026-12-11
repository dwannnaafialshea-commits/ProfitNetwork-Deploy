import type { Metadata } from "next";
import { LibraryBig } from "lucide-react";
import { PageIntro } from "@/components/ui";
import { Library } from "@/components/library";
import { resourcesIn } from "@/lib/content";

export const metadata: Metadata = { title: "Product Library" };

export default function ProductLibraryPage() {
  return <>
    <PageIntro title="Product Library" description="Browse digital products, templates, and marketing assets for your next launch." icon={LibraryBig} />
    <Library resources={resourcesIn("library")} />
  </>;
}
