import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NativeReadingPage } from "@/components/native-reading";
import { nativeReaders } from "@/lib/native-content";

type Props = { params: Promise<{ lesson: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return nativeReaders.university.map(({ id }) => ({ lesson: id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lesson } = await params;
  return { title: nativeReaders.university.find(({ id }) => id === lesson)?.title ?? "Lesson unavailable" };
}

export default async function LessonPage({ params }: Props) {
  const { lesson } = await params;
  const entry = nativeReaders.university.find(({ id }) => id === lesson);
  if (!entry) notFound();
  return <NativeReadingPage group="university" entry={entry} />;
}
