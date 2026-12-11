import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, ChevronRight, Lightbulb } from "lucide-react";
import { Markdown } from "@/components/markdown";
import {
  nativeImages, nativeReaders, readingCollections, type NativeReaderEntry,
} from "@/lib/native-content";

type ReadingGroup = keyof typeof readingCollections;

export function ReadingCollection({ group }: { group: "ebooks" | "ideas" }) {
  const entries = nativeReaders[group];
  const collection = readingCollections[group];
  return (
    <div className="reading-collection-grid">
      {entries.map(({ id, title, image, type }) => (
        <Link key={id} className="reading-collection-card" href={collection.path + "/" + id} prefetch={false}>
          {image ? <div className="reading-collection-cover"><Image {...image} alt="" fill
            sizes="(max-width: 640px) 45vw, (max-width: 1000px) 27vw, 240px" /></div>
            : <span className="icon-tile"><Lightbulb size={20} aria-hidden="true" /></span>}
          <span className="reading-collection-name">
            <strong>{title}</strong>
            {type && <small>{type}</small>}
          </span>
          <ArrowRight className="reading-card-arrow" size={16} aria-hidden="true" />
        </Link>
      ))}
    </div>
  );
}

const modules = [
  "Getting Started", "Accessing Your Digital Products", "From Zero to Launch",
  "Digital Product Selling Strategies", "Premium Marketing Kit", "Coaching & Support",
];

export function CourseOutline() {
  const course = nativeReaders.university;
  const groups = [
    { title: "Before you begin", lessons: course.filter(({ order }) => order === 1) },
    ...modules.map((title, index) => ({
      title, lessons: course.filter(({ title: entryTitle, order }) => order && entryTitle.startsWith(index + ".")),
    })),
    { title: "Course feedback", lessons: course.filter(({ order }) => !order) },
  ];
  return <div className="course-outline" id="course-outline">
    {groups.map(({ title, lessons }) => <section className="reading-section course-module" key={title}>
      <h3>{title}</h3>
      <ol>
        {lessons.map(({ id, title, order }) => <li key={id}>
          <Link href={"/university/" + id} prefetch={false}>
            <span className="lesson-number">{order ? String(order).padStart(2, "0") : <BookOpen size={16} aria-hidden="true" />}</span>
            <strong>{title}</strong>
            <ChevronRight size={17} aria-hidden="true" />
          </Link>
        </li>)}
      </ol>
    </section>)}
  </div>;
}

export function NativeReadingPage({ group, entry }: { group: ReadingGroup; entry: NativeReaderEntry }) {
  const collection = readingCollections[group];
  const entries = nativeReaders[group];
  const index = entries.indexOf(entry);
  const previous = entries[index - 1];
  const next = entries[index + 1];
  const image = entry.image;
  const location = collection.path + "/";

  return (
    <div className="native-reading">
      <Link className="text-link back-link" href={collection.path}><ArrowLeft size={16} aria-hidden="true" />{collection.title}</Link>
      <header className="page-intro detail-intro">
        <div className="resource-meta"><span>{entry.order ? "Lesson " + entry.order + " of 25" : entry.type ?? collection.itemLabel}</span></div>
        <h1>{entry.title}</h1>
      </header>
      <article className="reading-section">
        {image && <Image className="native-reading-cover" src={image.src} alt={image.alt}
          {...nativeImages[image.src]} sizes="(max-width: 640px) 85vw, 460px" />}
        <Markdown>{entry.markdown}</Markdown>
      </article>
      <nav className="reading-pagination" aria-label={"Browse " + collection.title}>
        {previous && <Link className="text-link" href={location + previous.id}><ArrowLeft size={17} aria-hidden="true" />{previous.title}</Link>}
        {next && <Link className="text-link" href={location + next.id}>{next.title}<ArrowRight size={17} aria-hidden="true" /></Link>}
      </nav>
    </div>
  );
}
