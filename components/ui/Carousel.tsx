"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Horizontal scroll-snap track with prev/next buttons. The hook is separate from the
 * markup so a section can place the buttons in its heading, away from the track.
 */
export function useCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const scroll = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-slide]");
    const step = card ? card.offsetWidth + 16 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return { trackRef, canPrev, canNext, scroll };
}

export function CarouselButtons({
  canPrev,
  canNext,
  onPrev,
  onNext,
  prevLabel,
  nextLabel,
}: {
  canPrev: boolean;
  canNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  prevLabel: string;
  nextLabel: string;
}) {
  const cls =
    "grid size-11 place-items-center rounded-[4px] border border-line bg-white text-ink transition-colors hover:bg-card disabled:cursor-default disabled:text-faint disabled:opacity-50 disabled:hover:bg-white";
  return (
    <div className="flex gap-2">
      <button type="button" onClick={onPrev} disabled={!canPrev} aria-label={prevLabel} className={cls}>
        <ChevronLeft aria-hidden className="size-4" />
      </button>
      <button type="button" onClick={onNext} disabled={!canNext} aria-label={nextLabel} className={cls}>
        <ChevronRight aria-hidden className="size-4" />
      </button>
    </div>
  );
}

export function CarouselTrack({
  trackRef,
  children,
  className,
}: {
  trackRef: RefObject<HTMLDivElement | null>;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      ref={trackRef}
      className={cn("no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden overscroll-x-contain scroll-smooth", className)}
    >
      {children}
    </div>
  );
}
