import { SKILL_GROUPS } from "@/lib/data";
import { SectionHeader } from "./SectionHeader";

export const SkillsSection: React.FC = () => {
  return (
    <section
      id="skills"
      className="border-b border-slate-800 bg-slate-950/80 py-16"
    >
      <div className="section-container">
        <SectionHeader
          eyebrow="Skills"
          title="Tools I use to ship reliable systems."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.label}
              className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4"
            >
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400 mb-3">
                {group.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-slate-700 bg-slate-900/80 px-2.5 py-1 text-[11px] text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
