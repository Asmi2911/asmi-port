import { PROJECTS } from "@/lib/data";
import { SectionHeader } from "./SectionHeader";
import Link from "next/link";
import { Github, ExternalLink } from "lucide-react";

export const ProjectsSection: React.FC = () => {
  return (
    <section
      id="projects"
      className="border-b border-slate-800 bg-slate-950 py-16"
    >
      <div className="section-container">
        <SectionHeader
          eyebrow="Projects"
          title="Selected work."
          subtitle="A mix of LLM/RAG systems, inference optimization, and backend/platform projects. More details and code are available on GitHub."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {PROJECTS.map((project) => (
            <article
              key={project.name}
              className="flex flex-col rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-950 to-slate-900 p-4 shadow-soft"
            >
              <div className="mb-3">
                <h3 className="text-sm font-semibold text-slate-50">
                  {project.name}
                </h3>
                <p className="text-xs text-brand-200">{project.tagline}</p>
              </div>
              <ul className="mb-3 space-y-1.5 text-xs text-slate-300">
                {project.descriptionBullets.map((b) => (
                  <li key={b}>• {b}</li>
                ))}
              </ul>
              <div className="mb-3 flex flex-wrap gap-1">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-slate-900/70 px-2 py-0.5 text-[10px] uppercase tracking-wide text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-auto flex flex-wrap gap-3 text-xs">
                {project.githubUrl && (
                  <Link
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 text-slate-200 hover:text-brand-200"
                  >
                    <Github className="h-3 w-3" />
                    Code
                  </Link>
                )}
                {project.demoUrl && (
                  <Link
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 text-slate-200 hover:text-brand-200"
                  >
                    <ExternalLink className="h-3 w-3" />
                    Live demo
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
