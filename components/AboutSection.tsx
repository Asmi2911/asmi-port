import { SectionHeader } from "./SectionHeader";
import { EDUCATION } from "@/lib/data";

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="border-b border-slate-800 bg-slate-950/60 py-16"
    >
      <div className="section-container">
        <SectionHeader
          eyebrow="About"
          title="Blending AI, systems, and product thinking."
          subtitle="I enjoy building systems that combine deep technical engineering with real usability from LLM/RAG pipelines and scalable inference infrastructure to full-stack platforms."
        />
        <div className="grid gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,1.3fr)]">
          <div className="space-y-4 text-sm text-slate-300">
            <p>
              I&apos;m currently pursuing my M.S. in Computer Engineering at New
              York University (Tandon School of Engineering) with a focus on
              machine learning, computer vision, and AI systems. My work sits at
              the intersection of{" "}
              <span className="font-medium text-slate-100">
                LLM/RAG pipelines
              </span>
              ,{" "}
              <span className="font-medium text-slate-100">
                inference optimization
              </span>{" "}
              and{" "}
              <span className="font-medium text-slate-100">
                backend/platform engineering
              </span>
              .
            </p>
            <p>
              I like to quantify impact: faster tokens/sec, lower latency,
              improved retrieval precision, better Core Web Vitals. Whether
              I&apos;m optimizing OpenVINO deployments, designing gRPC services,
              or shipping export-facing UIs, I care about real-world
              performance.
            </p>
            <p>
              Outside of class, I contribute to projects involving RAG over
              large finance corpora, efficient LLM inference, and developer
              tooling. I also write about AI systems and engineering patterns on
              my blog.
            </p>
          </div>

          <div className="space-y-4 rounded-2xl border border-slate-800 bg-slate-950/80 p-4 shadow-soft">
            <h3 className="text-sm font-semibold text-slate-100">
              Education
            </h3>
            <div className="space-y-4 text-xs text-slate-300">
              {EDUCATION.map((ed) => (
                <div key={ed.school} className="border-l border-slate-700 pl-4">
                  <p className="text-[13px] font-semibold text-slate-50">
                    {ed.school}
                  </p>
                  <p className="text-[12px] text-brand-200">{ed.degree}</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    {ed.location} · {ed.period}
                  </p>
                  <ul className="mt-1 list-disc pl-4">
                    {ed.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
