import { destinationByGroup } from "@/lib/navigation";

export type Cover = { src: string; width: number; height: number; alt: string };
export const nativeCollections = ["university", "ebooks", "ideas", "creator", "special"] as const;
export type Resource = {
  id: string;
  title: string;
  description: string;
  category: string;
  type: string;
  group: string;
  url?: string;
  provider: string;
  nativeCollection?: (typeof nativeCollections)[number];
  markdown: string;
  image?: Cover;
  note?: string;
  anchor?: string;
  tool?: boolean;
  kit?: boolean;
  label?: string;
};

export function resourceHref(resource: Resource) {
  if (resource.group === "library" || resource.group === "bonus") {
    return "/resources/" + resource.id;
  }
  const anchor = resource.group === "licensing" ? resource.id : resource.anchor;
  return destinationByGroup[resource.group] + (anchor ? "#" + anchor : "");
}
