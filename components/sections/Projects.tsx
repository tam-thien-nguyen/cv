"use client";

import { useLocale, useTranslations } from "next-intl";
import { Container, DotField, SectionHeading, TextLink } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { CarouselButtons, CarouselTrack, useCarousel } from "@/components/ui/Carousel";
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

const gutter = "pl-[max(1rem,calc((100vw-1088px)/2+1rem))] pr-[max(1rem,calc((100vw-1088px)/2+1rem))]";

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
      <div className="relative border-y border-line py-4">
        <DotField className="-left-24 top-0 h-full w-80" />
        <CarouselTrack trackRef={trackRef} className={`${gutter} scroll-pl-[max(1rem,calc((100vw-1088px)/2+1rem))]`}>
          {projects.map((p, i) => {
            const c = companyById(p.companyId);
            return (
              <Reveal key={p.id} delay={i * 0.06} className="w-[min(342px,calc(100vw-4rem))] shrink-0 snap-start">
                <article data-slide>
                  <div aria-hidden className={`relative grid aspect-[0.88] place-items-center overflow-hidden rounded-md ${art[p.id]}`}>
                    <LineArt shape="wave" lines={18} className="absolute inset-0 size-full opacity-70 mix-blend-overlay" />
                    <span className="relative grid size-[108px] place-items-center rounded-xl bg-white px-2 text-center text-[17px] font-bold leading-tight tracking-[-0.02em] text-ink shadow-[0_10px_30px_-10px_rgba(0,0,0,0.35)]">
                      {p.name}
                    </span>
                  </div>
                  <p className="mt-6 text-[15px] leading-relaxed text-muted">
                    <span className="font-medium text-ink">{p.name}</span> {l(p.summary, locale)}
                  </p>
                  <p className="mt-1 text-[13px] text-faint">
                    {c.short} · {c.start} – {c.end ?? tc("today")}
                  </p>
                  {p.url ? (
                    <TextLink href={l(p.url, locale)} target="_blank" rel="noopener noreferrer" className="mt-3">
                      {p.linkLabel ? l(p.linkLabel, locale) : t("visit", { name: p.name })}
                      <span className="sr-only"> {tc("newTab")}</span>
                    </TextLink>
                  ) : (
                    <TextLink href={`mailto:${profile.email}?subject=${encodeURIComponent(p.name)}`} className="mt-3">
                      {t("link", { name: p.name })}
                    </TextLink>
                  )}
                </article>
              </Reveal>
            );
          })}
        </CarouselTrack>
      </div>
    </section>
  );
}
