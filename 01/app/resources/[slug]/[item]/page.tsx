import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NativeReadingPage } from "@/components/native-reading";
import { nativeReaders } from "@/lib/native-content";

type Props = { params: Promise<{ slug: string; item: string }> };
export const dynamicParams = false;
const readers = {
  "marketing-sales-ebooks": "ebooks",
  "digital-product-ideas": "ideas",
} as const;

export function generateStaticParams() {
  return Object.entries(readers).flatMap(([slug, group]) => nativeReaders[group].map(({ id }) => ({ slug, item: id })));
}

function lookup(slug: string, item: string) {
  if (!Object.hasOwn(readers, slug)) return undefined;
  const group = readers[slug as keyof typeof readers];
  return { group, entry: nativeReaders[group].find(({ id }) => id === item) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, item } = await params;
  return { title: lookup(slug, item)?.entry?.title ?? "Resource unavailable" };
}

export default async function CollectionItemPage({ params }: Props) {
  const { slug, item } = await params;
  const result = lookup(slug, item);
  if (!result?.entry) notFound();
  return <NativeReadingPage group={result.group} entry={result.entry} />;
}
