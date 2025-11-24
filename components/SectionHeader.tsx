import React from "react";

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
};

export const SectionHeader: React.FC<Props> = ({
  eyebrow,
  title,
  subtitle
}) => (
  <div className="mb-10 text-center md:text-left">
    {eyebrow && (
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-400 mb-2">
        {eyebrow}
      </p>
    )}
    <h2 className="text-2xl sm:text-3xl font-semibold text-slate-50 mb-2">
      {title}
    </h2>
    {subtitle && (
      <p className="text-sm sm:text-base text-slate-400 max-w-2xl">
        {subtitle}
      </p>
    )}
  </div>
);
