"use client";

import { useState } from "react";
import { SectionHeader } from "./SectionHeader";
import { LINKS } from "@/lib/data";

export const ContactSection: React.FC = () => {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setError(null);

    const formData = new FormData(event.currentTarget);
    const body = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      subject: formData.get("subject") as string,
      message: formData.get("message") as string
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || "Failed to send message.");
      }

      setStatus("success");
      (event.target as HTMLFormElement).reset();
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error ? err.message : "Something went wrong. Try again."
      );
      setStatus("error");
    }
  }

  return (
    <section
      id="contact"
      className="border-b border-slate-800 bg-slate-950 py-16"
    >
      <div className="section-container">
        <SectionHeader
          eyebrow="Contact"
          title="Let’s talk."
          subtitle="I’m open to internships, full-time roles, and collaborations around AI/ML, LLM infra, backend engineering, and data platforms."
        />
        <div className="grid gap-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-2xl border border-slate-800 bg-slate-950/80 p-4 shadow-soft"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1">
                <label
                  htmlFor="name"
                  className="text-xs font-medium text-slate-200"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-slate-50 outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-500"
                />
              </div>
              <div className="space-y-1">
                <label
                  htmlFor="email"
                  className="text-xs font-medium text-slate-200"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-slate-50 outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-500"
                />
              </div>
            </div>
            <div className="space-y-1">
              <label
                htmlFor="subject"
                className="text-xs font-medium text-slate-200"
              >
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                required
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-slate-50 outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-500"
              />
            </div>
            <div className="space-y-1">
              <label
                htmlFor="message"
                className="text-xs font-medium text-slate-200"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="w-full resize-none rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-slate-50 outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-500"
              />
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-brand-500 to-brand-400 px-4 py-2 text-xs font-medium text-slate-950 shadow-soft hover:from-brand-400 hover:to-brand-300 disabled:cursor-not-allowed disabled:opacity-60 transition-colors"
            >
              {status === "loading" ? "Sending…" : "Send message"}
            </button>

            {status === "success" && (
              <p className="text-xs text-emerald-300">
                Thanks for reaching out — your message has been submitted.
              </p>
            )}
            {status === "error" && error && (
              <p className="text-xs text-red-300">{error}</p>
            )}
          </form>

          <div className="space-y-4 rounded-2xl border border-slate-800 bg-slate-950/80 p-4 text-xs text-slate-300">
            <p>
              Prefer email directly? You can always reach me at{" "}
              <a
                href={`mailto:${LINKS.email}`}
                className="font-medium text-brand-300 hover:text-brand-200"
              >
                {LINKS.email}
              </a>
              .
            </p>
            <p>
              I&apos;m especially excited about roles involving ML systems,
              LLM/RAG infra, and backend/platform engineering where I can ship
              measurable impact and work closely with both product and research
              teams.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
