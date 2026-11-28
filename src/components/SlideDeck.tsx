"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { slideImages } from "@/data/slides";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function SlideDeck() {
  const [index, setIndex] = useState(0);
  const total = slideImages.length;
  const current = slideImages[index];

  const goPrev = useCallback(() => {
    setIndex((value) => (value - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setIndex((value) => (value + 1) % total);
  }, [total]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") goPrev();
      if (event.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrev]);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-4">
      <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[color-mix(in_oklab,var(--atlas-ink)_72%,transparent)] shadow-[0_24px_60px_-28px_rgba(8,28,36,0.75)] backdrop-blur-md">
        <div className="relative aspect-[16/9] w-full bg-[var(--atlas-ocean)]">
          <Image
            key={current}
            src={current}
            alt={`Freedom Dream slide ${index + 1} of ${total}`}
            fill
            priority={index === 0}
            className="object-contain"
            sizes="(max-width: 1152px) 100vw, 1152px"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-[var(--atlas-mist)]">
          Slide {index + 1} of {total}
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            className={cn(
              buttonVariants({ variant: "outline" }),
              "border-white/20 bg-white/5 text-[var(--atlas-foam)] hover:bg-white/10 hover:text-white",
            )}
            aria-label="Previous slide"
          >
            <ChevronLeft data-icon="inline-start" />
            Prev
          </button>
          <button
            type="button"
            onClick={goNext}
            className={cn(
              buttonVariants({ variant: "outline" }),
              "border-white/20 bg-white/5 text-[var(--atlas-foam)] hover:bg-white/10 hover:text-white",
            )}
            aria-label="Next slide"
          >
            Next
            <ChevronRight data-icon="inline-end" />
          </button>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {slideImages.map((src, slideIndex) => (
          <button
            key={src}
            type="button"
            onClick={() => setIndex(slideIndex)}
            aria-label={`Go to slide ${slideIndex + 1}`}
            aria-current={slideIndex === index}
            className={cn(
              "relative h-16 w-28 shrink-0 overflow-hidden rounded-lg border transition",
              slideIndex === index
                ? "border-[var(--atlas-marker)] ring-2 ring-[var(--atlas-marker)]/40"
                : "border-white/15 opacity-70 hover:opacity-100",
            )}
          >
            <Image
              src={src}
              alt=""
              fill
              className="object-cover"
              sizes="112px"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
