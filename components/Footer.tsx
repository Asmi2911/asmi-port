import { LINKS } from "@/lib/data";
import Link from "next/link";
import { SocialLinks } from "./SocialLinks";

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-slate-800 bg-slate-950/90 py-6">
      <div className="section-container flex flex-col items-center justify-between gap-4 text-[11px] text-slate-400 sm:flex-row">
        <p>
          © {year} Asmita Sonavane. Crafted with Next.js, Tailwind, and a lot of
          coffee.
        </p>
        <div className="flex items-center gap-6">
          <Link href={LINKS.linkedin} target="_blank" rel="noreferrer noopener">
            LinkedIn
          </Link>
          <Link href={LINKS.github} target="_blank" rel="noreferrer noopener">
            GitHub
          </Link>
          <Link href={LINKS.blog} target="_blank" rel="noreferrer noopener">
            Blog
          </Link>
          <SocialLinks className="hidden sm:flex" />
        </div>
      </div>
    </footer>
  );
};
