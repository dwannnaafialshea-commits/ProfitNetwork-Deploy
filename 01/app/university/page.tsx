import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, GraduationCap } from "lucide-react";
import { PageIntro, SectionHeading } from "@/components/ui";
import { Markdown } from "@/components/markdown";
import { CourseOutline } from "@/components/native-reading";
import { resourcesIn } from "@/lib/content";
import { nativeReaders } from "@/lib/native-content";

export const metadata: Metadata = { title: "Digital Product University" };

export default function UniversityPage() {
  const [course] = resourcesIn("university");
  return (
    <>
      <PageIntro title="Digital Product University" description="Build your skills from product research through launch." icon={GraduationCap} />
      <section className="detail-panel">
        <div className="detail-art">{course.image && <Image src={course.image.src} alt={course.image.alt}
          width={course.image.width} height={course.image.height} sizes="(max-width: 800px) 90vw, 550px" preload />}</div>
        <div className="detail-copy">
          <div className="resource-meta"><span>{course.type}</span><span>{course.provider}</span></div>
          <h2>{course.title}</h2>
          <Markdown>{course.markdown}</Markdown>
          <Link href={"/university/" + nativeReaders.university[0].id} className="button button-primary">
            Start the Course<ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <section className="dashboard-section">
        <SectionHeading title="Course curriculum" description="Choose a lesson or work through the curriculum in order." />
        <CourseOutline />
      </section>
    </>
  );
}
