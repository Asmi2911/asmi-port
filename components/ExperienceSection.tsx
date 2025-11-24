import { EXPERIENCE } from "@/lib/data";
import { SectionHeader } from "./SectionHeader";

export const ExperienceSection: React.FC = () => {
  return (
    <section
      id="experience"
      className="border-b border-slate-800 bg-slate-950 py-16"
    >
      <div className="section-container">
        <SectionHeader
          eyebrow="Experience"
          title="Recent roles & impact."
          subtitle="A mix of AI advocacy, full-stack engineering, and networked systems work — always with an eye on reliability and measurable improvements."
        />
        <div className="space-y-8">
          {EXPERIENCE.map((exp) => (
            <div
              key={`${exp.company}-${exp.role}`}
              className="grid gap-3 rounded-2xl border border-slate-800 bg-slate-950/80 p-4 shadow-soft sm:grid-cols-[minmax(0,1.3fr)_minmax(0,2fr)]"
            >
              <div>
                <p className="text-sm font-semibold text-slate-50">
                  {exp.role}
                </p>
                <p className="text-xs text-brand-200">{exp.company}</p>
                <p className="mt-1 text-[11px] text-slate-400">
                  {exp.location} · {exp.period}
                </p>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {exp.bullets.map((b) => (
                  <li key={b} className="leading-relaxed">
                    • {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
