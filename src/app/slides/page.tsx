import type { Metadata } from "next";
import Link from "next/link";
import { SlideDeck } from "@/components/SlideDeck";
import { buttonVariants } from "@/components/ui/button";
import { SLIDES_PDF_HREF } from "@/data/slides";
import { cn } from "@/lib/utils";
import { ArrowLeft, Download } from "lucide-react";

export const metadata: Metadata = {
  title: "Freedom Dream Slides · Living Atlas",
  description:
    "Project slides for the Living Atlas freedom dream: preserving underrepresented stories.",
};

export default function SlidesPage() {
  return (
    <div className="flex min-h-[100dvh] flex-col bg-[var(--atlas-ocean-deep)] text-[var(--atlas-foam)]">
      <div className="atlas-glow pointer-events-none absolute inset-0" aria-hidden />
      <div className="atlas-grain pointer-events-none absolute inset-0 opacity-30" aria-hidden />

      <header className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-8">
        <div className="min-w-0">
          <p className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[var(--atlas-marker-soft)]">
            Freedom dream project
          </p>
          <h1 className="mt-1 font-display text-2xl tracking-tight sm:text-3xl">
            Project slides
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "border-white/20 bg-white/5 text-[var(--atlas-foam)] hover:bg-white/10 hover:text-white",
            )}
          >
            <ArrowLeft data-icon="inline-start" />
            Back to globe
          </Link>
          <a
            href={SLIDES_PDF_HREF}
            download="Freedom-Dream-Slides.pdf"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "border-white/20 bg-white/5 text-[var(--atlas-foam)] hover:bg-white/10 hover:text-white",
            )}
          >
            <Download data-icon="inline-start" />
            Download PDF
          </a>
        </div>
      </header>

      <main className="relative z-10 flex flex-1 flex-col px-4 py-4 sm:px-6 sm:py-6">
        <SlideDeck />
      </main>
    </div>
  );
}
