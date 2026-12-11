import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import MarkdownRenderer, { defaultUrlTransform } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";
import { guideArtwork } from "@/lib/content";
import { nativeImages } from "@/lib/native-content";

const schema = {
  ...defaultSchema,
  tagNames: [...(defaultSchema.tagNames ?? []), "aside", "u"],
};

const headingAnchors: Record<string, string> = {
  "Step 1: Learn the fundamentals": "selling-fundamentals",
  "Step 2: Set up your store": "store-setup",
  "Marketing Kit": "marketing-kit",
};

function MarkdownExternalLink({ href, children }: { href?: string; children?: ReactNode }) {
  if (href?.startsWith("/") && !href.startsWith("//")) {
    return href.endsWith(".pdf") ? <a href={href} target="_blank" rel="noopener noreferrer">{children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a> : <Link href={href}>{children}</Link>;
  }
  if (!href?.startsWith("https://")) return <span>{children}</span>;
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}
    <ExternalLink className="inline-external" size={13} aria-hidden="true" />
    <span className="sr-only"> (opens in a new tab)</span>
  </a>;
}

function hasLocalArt(url: string) {
  return Object.hasOwn(guideArtwork, url) || Object.hasOwn(nativeImages, url);
}

export function Markdown({ children }: { children: string }) {
  return (
    <div className="prose">
      <MarkdownRenderer remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw, [rehypeSanitize, schema]]}
        urlTransform={(url, key) => key === "src" && !hasLocalArt(url) ? "" : defaultUrlTransform(url)}
        components={{
          h3: ({ children }) => <h3 id={typeof children === "string" ? headingAnchors[children] : undefined}>{children}</h3>,
          a: ({ children, href }) => <MarkdownExternalLink href={href}>{children}</MarkdownExternalLink>,
          table: ({ children }) => <div className="table-wrap" tabIndex={0} role="region" aria-label="Scrollable table"><table>{children}</table></div>,
          img: ({ src, alt }) => {
            if (typeof src !== "string" || !hasLocalArt(src)) return null;
            const guide = guideArtwork[src];
            const size = guide ?? nativeImages[src];
            return <Image className={guide ? "prose-image" : "prose-image prose-image-wide"} src={src} alt={guide?.alt ?? alt ?? ""}
              width={size.width} height={size.height} sizes={guide ? "(max-width: 720px) 85vw, 410px" : "(max-width: 800px) 85vw, 680px"} />;
          },
        }}>
        {children}
      </MarkdownRenderer>
    </div>
  );
}
