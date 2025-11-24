import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SocialLinks } from "./SocialLinks";
import { LINKS } from "@/lib/data";

export const Hero: React.FC = () => {
  return (
    <section
      id="top"
      className="border-b border-slate-800 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900"
    >
      <div className="section-container flex flex-col gap-10 py-16 md:flex-row md:items-center md:justify-between">
        {/* Left column */}
        <div className="max-w-xl space-y-6">
          <p className="inline-flex items-center rounded-full border border-brand-500/50 bg-slate-950/80 px-3 py-1 text-xs font-medium text-brand-200 shadow-soft">
            Software Engineer (AI/ML)
          </p>

          <h1 className="text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl lg:text-5xl">
            Turning{" "}
            <span className="bg-gradient-to-r from-brand-300 to-brand-500 bg-clip-text text-transparent">
              models &amp; systems
            </span>{" "}
            into reliable products.
          </h1>

          <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
            I&apos;m Asmita Sonavane, an M.S. Computer Engineering student at
            NYU Tandon. I design{" "}
            <span className="font-medium text-slate-100">
              end-to-end AI systems
            </span>
            —from{" "}
            <span className="font-medium text-slate-100">
              LLM/RAG pipelines and model optimization
            </span>{" "}
            to{" "}
            <span className="font-medium text-slate-100">
              scalable backend and distributed services
            </span>
            . My work focuses on building{" "}
            <span className="font-medium text-slate-100">
              reliable, high-performance systems
            </span>{" "}
            with measurable gains in latency, throughput, and real-world impact.
          </p>

          {/* CTA row – only "View projects" now */}
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-brand-400 px-4 py-2 text-sm font-medium text-slate-950 shadow-soft hover:from-brand-400 hover:to-brand-300 transition-colors"
            >
              View projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-2">
            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-slate-500">
              Connect
            </p>
            <SocialLinks />
          </div>
        </div>

        {/* Right column: snapshot card */}
        <div className="flex w-full max-w-sm flex-col gap-4 rounded-3xl border border-slate-800 bg-slate-950/80 p-5 shadow-soft">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            Snapshot
          </p>
          <ul className="space-y-3 text-xs text-slate-300">
            <li>
              🎓 M.S. Computer Engineering @ NYU Tandon (May 2026). Focus on
              ML, AI systems, distributed computing, and performance
              engineering.
            </li>
            <li>
              ⚙️ Building end-to-end LLM/RAG systems, model optimization
              pipelines, and scalable backend services with strong
              observability, benchmarks, and SLO-driven engineering.
            </li>
            <li>
              💼 Experience across Intel (AI Student Ambassador), MoviExim
              (full-stack + platform engineering), SD-WAN systems, and academic
              ML/AI research.
            </li>
            <li>
              ✍️ I write about AI systems, engineering efficiency, and reliable
              ML operations on my blog.
            </li>
          </ul>
          <Link
            href={LINKS.blog}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-1 inline-flex text-xs font-medium text-brand-300 hover:text-brand-200"
          >
            Read my latest posts →
          </Link>
        </div>
      </div>
    </section>
  );
};
