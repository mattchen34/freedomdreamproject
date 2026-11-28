import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Freedom Dream Slides · Living Atlas",
  description:
    "Project slides for the Living Atlas freedom dream: preserving underrepresented stories.",
};

const SLIDES_HREF = "/freedom-dream-slides.pdf";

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
            href={SLIDES_HREF}
            download="Freedom-Dream-Slides.pdf"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "border-white/20 bg-white/5 text-[var(--atlas-foam)] hover:bg-white/10 hover:text-white",
            )}
          >
            <Download data-icon="inline-start" />
            Download PDF
          </a>
          <a
            href={SLIDES_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "default" }),
              "bg-[var(--atlas-marker)] text-[var(--atlas-foam)] hover:bg-[var(--atlas-marker)]/85",
            )}
          >
            <ExternalLink data-icon="inline-start" />
            Open full screen
          </a>
        </div>
      </header>

      <main className="relative z-10 flex flex-1 flex-col px-4 py-4 sm:px-6 sm:py-6">
        <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col overflow-hidden rounded-2xl border border-white/15 bg-[color-mix(in_oklab,var(--atlas-ink)_72%,transparent)] shadow-[0_24px_60px_-28px_rgba(8,28,36,0.75)] backdrop-blur-md">
          <iframe
            title="Freedom Dream project slides"
            src={`${SLIDES_HREF}#view=FitH`}
            className="min-h-[70dvh] w-full flex-1 bg-[var(--atlas-ocean)]"
          />
        </div>
        <p className="mx-auto mt-3 max-w-6xl text-xs text-[var(--atlas-mist)] sm:text-sm">
          If the preview looks blank on your phone, use Open full screen or
          Download PDF.
        </p>
      </main>
    </div>
  );
}
