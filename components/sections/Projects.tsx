"use client";

import { useLocale, useTranslations } from "next-intl";
import { Container, DotField, SectionHeading, TextLink } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { CarouselButtons, CarouselSlide, CarouselTrack, useCarousel } from "@/components/ui/Carousel";
import { LineArt } from "@/components/illustrations/LineArt";
import { projects } from "@/content/projects";
import { companyById } from "@/content/experience";
import { profile } from "@/content/profile";
import { l } from "@/lib/utils";

// Decorative gradient per project card (story-card style). Names render as text tiles — no logos.
const art: Record<string, string> = {
  bsh: "bg-[linear-gradient(135deg,#ff3d5a_0%,#f04fd0_45%,#6b8cff_100%)]",
  "credit-suisse": "bg-[linear-gradient(160deg,#41e2b0_0%,#3dd6a3_100%)]",
  festo: "bg-[linear-gradient(160deg,#2a1f7a_0%,#14123d_100%)]",
  "lotto-thueringen": "bg-[linear-gradient(160deg,#ff5a1f_0%,#ff3d00_100%)]",
  "mercedes-me": "bg-[linear-gradient(160deg,#cfd6e3_0%,#6f7a8f_100%)]",
};

/** Spans the track's 3 rows (art | text | link) and passes them down to the card. */
const subgrid = "row-span-3 grid grid-rows-subgrid";

export function Projects() {
  const t = useTranslations("projects");
  const tc = useTranslations("common");
  const te = useTranslations("experience");
  const locale = useLocale();
  const { trackRef, canPrev, canNext, scroll } = useCarousel();

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative">
      <Container frame>
        <SectionHeading
          id="projects-title"
          title={t("title")}
          subtitle={t("subtitle")}
          actions={
            <CarouselButtons
              canPrev={canPrev}
              canNext={canNext}
              onPrev={() => scroll(-1)}
              onNext={() => scroll(1)}
              prevLabel={te("prev")}
              nextLabel={te("next")}
            />
          }
        />
      </Container>
      <div className="border-line relative border-y py-4">
        <DotField className="top-0 -left-24 h-full w-80" />
        {/* The track is a 3-row grid (art | text | link). Every card spans the rows through a
            subgrid chain (slide > article), so the rows are shared by all cards and every link
            sits on the same line, however long the summary is.
            One Reveal for the whole track (as in Experience), not one per slide: a per-slide
            reveal needs 20% of the slide in view, and the peeking 2nd slide shows only ~20%,
            so it stayed invisible until swiped. */}
        <Reveal y={28}>
          <CarouselTrack
            trackRef={trackRef}
            className="grid grid-flow-col grid-rows-[auto_auto_auto] gap-y-0"
          >
            {projects.map((p) => {
              const c = companyById(p.companyId);
              return (
                <CarouselSlide key={p.id} className={subgrid}>
                  <article className={subgrid}>
                    <div
                      aria-hidden
                      className={`relative grid aspect-[0.88] place-items-center overflow-hidden rounded-md ${art[p.id]}`}
                    >
                      <LineArt
                        shape="wave"
                        lines={18}
                        className="absolute inset-0 size-full opacity-70 mix-blend-overlay"
                      />
                      <span className="text-ink relative grid size-[108px] place-items-center rounded-xl bg-white px-2 text-center text-[17px] leading-tight font-bold tracking-[-0.02em] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.35)]">
                        {p.name}
                      </span>
                    </div>
                    <div className="mt-6">
                      <p className="text-muted text-[15px] leading-relaxed">
                        <span className="text-ink font-medium">{p.name}</span> {l(p.summary, locale)}
                      </p>
                      <p className="text-faint mt-1 text-[13px]">
                        {c.short} · {c.start} – {c.end ?? tc("today")}
                      </p>
                    </div>
                    {p.url ? (
                      <TextLink
                        href={l(p.url, locale)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 self-start justify-self-start"
                      >
                        {p.linkLabel ? l(p.linkLabel, locale) : t("visit", { name: p.name })}
                        <span className="sr-only"> {tc("newTab")}</span>
                      </TextLink>
                    ) : (
                      <TextLink
                        href={`mailto:${profile.email}?subject=${encodeURIComponent(p.name)}`}
                        className="mt-3 self-start justify-self-start"
                      >
                        {t("link", { name: p.name })}
                      </TextLink>
                    )}
                  </article>
                </CarouselSlide>
              );
            })}
          </CarouselTrack>
        </Reveal>
      </div>
    </section>
  );
}
