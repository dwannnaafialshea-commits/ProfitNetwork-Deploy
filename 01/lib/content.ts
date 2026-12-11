import "server-only";
import data from "@/content/generated/member-content.json";
import { destinationByGroup } from "@/lib/navigation";
import { importedSearchEntries } from "@/lib/native-content";
import { nativeCollections, resourceHref, type Cover, type Resource } from "@/lib/resource";
import type { SearchEntry } from "@/lib/search";

export type Section = {
  id: string;
  title: string;
  markdown: string;
  day?: string;
  variant?: string;
};

export const resources: Resource[] = data.resources.map((item) => ({
  ...item,
  nativeCollection: nativeCollections.find((group) => group === item.nativeCollection),
}));
export const sections: Record<keyof typeof data.sections, Section[]> = data.sections;
export const guideArtwork: Record<string, Cover> = data.guideArtwork;

export function resourcesIn(group: string) {
  return resources.filter((resource) => resource.group === group);
}

const sectionSearchGroups = [
  { key: "start", href: "/start-here", category: "Start Here" },
  { key: "roadmap", href: "/roadmap", category: "7-Day Roadmap" },
  { key: "licensing", href: "/faq-licensing", category: "FAQ & Licensing" },
] as const;

function keywordsFrom(markdown: string) {
  return markdown.replace(/https?:\/\/\S+|\/assets\/\S+/g, " ")
    .replace(/[^\p{L}\p{N}]+/gu, " ").toLowerCase().trim()
    .split(/\s+/).filter((word) => word.length > 3)
    .filter((word, index, words) => words.indexOf(word) === index).join(" ");
}

export const searchEntries: SearchEntry[] = [
  ...resources.map((resource) => ({
    title: resource.title,
    description: resource.description,
    category: [resource.category, resource.type].join(" · "),
    href: resourceHref(resource),
    area: destinationByGroup[resource.group],
    keywords: [resource.provider, keywordsFrom(resource.markdown)].join(" "),
  })),
  ...sectionSearchGroups.flatMap(({ key, href, category }) => sections[key].map((section) => ({
    title: [section.day, section.title].filter(Boolean).join(" · "),
    category,
    href: href + "#" + section.id,
    keywords: keywordsFrom(section.markdown),
  }))),
  ...importedSearchEntries,
];
