"use client";

import { Github, Linkedin, Rss } from "lucide-react";
import Link from "next/link";
import { LINKS } from "@/lib/data";

export const SocialLinks: React.FC<{ className?: string }> = ({
  className
}) => {
  return (
    <div className={`flex items-center gap-4 ${className ?? ""}`}>
      <Link
        href={LINKS.linkedin}
        target="_blank"
        rel="noreferrer noopener"
        aria-label="LinkedIn"
        className="rounded-full border border-slate-700 bg-slate-900/60 p-2 hover:border-brand-400 hover:bg-slate-900 transition-colors"
      >
        <Linkedin className="h-4 w-4" />
      </Link>
      <Link
        href={LINKS.github}
        target="_blank"
        rel="noreferrer noopener"
        aria-label="GitHub"
        className="rounded-full border border-slate-700 bg-slate-900/60 p-2 hover:border-brand-400 hover:bg-slate-900 transition-colors"
      >
        <Github className="h-4 w-4" />
      </Link>
      <Link
        href={LINKS.blog}
        target="_blank"
        rel="noreferrer noopener"
        aria-label="Blog"
        className="rounded-full border border-slate-700 bg-slate-900/60 p-2 hover:border-brand-400 hover:bg-slate-900 transition-colors"
      >
        <Rss className="h-4 w-4" />
      </Link>
    </div>
  );
};
