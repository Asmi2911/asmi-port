import { WRITING_HIGHLIGHTS } from "@/lib/data";
import { SectionHeader } from "./SectionHeader";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { LINKS } from "@/lib/data";

export const WritingSection: React.FC = () => {
  return (
    <section
      id="writing"
      className="border-b border-slate-800 bg-slate-950/80 py-16"
    >
      <div className="section-container">
        <SectionHeader
          eyebrow="Writing"
          title="Blog highlights."
          subtitle="I write about AI systems, RAG pipelines, inference efficiency, and reproducible ML."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {WRITING_HIGHLIGHTS.map((post) => (
            <article
              key={post.title}
              className="flex flex-col rounded-2xl border border-slate-800 bg-slate-950/80 p-4"
            >
              <h3 className="mb-1 text-sm font-semibold text-slate-50">
                {post.title}
              </h3>
              <p className="mb-3 text-xs text-slate-300">
                {post.description}
              </p>
              <Link
                href={post.url}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-auto inline-flex items-center gap-1 text-xs text-brand-300 hover:text-brand-200"
              >
                Read on blog
                <ExternalLink className="h-3 w-3" />
              </Link>
            </article>
          ))}
        </div>
        <div className="mt-6 text-center">
          <Link
            href={LINKS.blog}
            target="_blank"
            rel="noreferrer noopener"
            className="text-xs font-medium text-brand-300 hover:text-brand-200"
          >
            View all posts →
          </Link>
        </div>
      </div>
    </section>
  );
};
