import "server-only";
import data from "@/content/generated/native-content.json";
import type { SearchEntry } from "@/lib/search";

export type NativeImage = { src: string; alt: string };
export type NativeReaderEntry = {
  id: string;
  title: string;
  order?: number;
  image?: NativeImage;
  type?: string;
  markdown: string;
};
export type CatalogEntry = {
  id: string;
  title: string;
  categories: string[];
  license: string;
  licenseUrl?: string;
  image?: NativeImage;
  url?: string;
  provider?: string;
  alternateUrl?: string;
};

export const nativeReaders: Record<"university" | "ebooks" | "ideas", NativeReaderEntry[]> = data.readers;
export const nativeCatalogs: Record<"creator" | "special", CatalogEntry[]> = data.catalogs;
export const nativeImages: Record<string, { width: number; height: number }> = data.images;
export const nativeDocuments = data.documents;

export const readingCollections = {
  university: { path: "/university", area: "/university", title: "Digital Product University", itemLabel: "Lesson" },
  ebooks: { path: "/resources/marketing-sales-ebooks", area: "/bonuses", title: "24 Digital Marketing & Sales Ebooks", itemLabel: "Ebook" },
  ideas: { path: "/resources/digital-product-ideas", area: "/bonuses", title: "Digital Product Ideas", itemLabel: "Niche" },
} as const;

export const importedSearchEntries: SearchEntry[] = (Object.keys(readingCollections) as (keyof typeof readingCollections)[])
  .flatMap((group) => {
    const collection = readingCollections[group];
    return nativeReaders[group].map(({ id, title, order }) => ({
      title, href: collection.path + "/" + id, area: collection.area,
      category: collection.title, keywords: [collection.itemLabel, order].filter(Boolean).join(" "),
    }));
  });
