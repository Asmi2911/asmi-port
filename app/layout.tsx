import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Asmita Sonavane",
  description:
    "Portfolio of Asmita Sonavane – AI/ML engineer and full-stack systems developer building efficient LLM, RAG, and backend platforms."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 text-slate-50">
        <Navbar />
        <main className="pt-20 pb-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
