"use client";

import { useLocale, useTranslations } from "next-intl";
import { Container, DotField, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { CarouselButtons, CarouselTrack, useCarousel } from "@/components/ui/Carousel";
import { LineArt } from "@/components/illustrations/LineArt";
import { companies } from "@/content/experience";
import { projects } from "@/content/projects";
import { l } from "@/lib/utils";

// Decorative colour per company card (case-study style).
const palette: Record<string, { bg: string; panel: string }> = {
  neteleven: { bg: "bg-[#0d7a57]", panel: "bg-[#0a5f44]" },
  evana: { bg: "bg-[#3b3d9c]", panel: "bg-[#2c2e7d]" },
  arithnea: { bg: "bg-[#c4441f]", panel: "bg-[#a53716]" },
  mediaman: { bg: "bg-[#8e9cf5]", panel: "bg-[#7988e8]" },
};

/** Gutter that aligns the first slide with the framed content column. */
const gutter = "pl-[max(1rem,calc((100vw-1088px)/2+1rem))] pr-[max(1rem,calc((100vw-1088px)/2+1rem))]";

export function Experience() {
  const t = useTranslations("experience");
  const tc = useTranslations("common");
  const locale = useLocale();
  const { trackRef, canPrev, canNext, scroll } = useCarousel();

  return (
    <section id="experience" aria-labelledby="experience-title" className="relative">
      <Container frame>
        <SectionHeading
          id="experience-title"
          title={t("title")}
          subtitle={t("subtitle")}
          actions={
            <CarouselButtons
              canPrev={canPrev}
              canNext={canNext}
              onPrev={() => scroll(-1)}
              onNext={() => scroll(1)}
              prevLabel={t("prev")}
              nextLabel={t("next")}
            />
          }
        />
      </Container>

      <div className="relative border-y border-line py-4">
        <DotField className="-left-24 top-0 h-full w-80" />
        <Reveal y={28}>
          <CarouselTrack trackRef={trackRef} className={`${gutter} scroll-pl-[max(1rem,calc((100vw-1088px)/2+1rem))]`}>
            {companies.map((c) => {
              const owned = projects.filter((p) => p.companyId === c.id);
              const colors = palette[c.id];
              return (
                <article
                  key={c.id}
                  data-slide
                  className={`relative grid w-[min(1056px,calc(100vw-2rem))] shrink-0 snap-start overflow-hidden rounded-md text-white md:grid-cols-[1.03fr_1fr] ${colors.bg}`}
                >
                  <div className="relative flex flex-col justify-between gap-10 p-6 md:min-h-[460px] md:p-8">
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.22)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_right,#000,transparent_80%)]" />
                    <p className="relative text-[15px] font-semibold uppercase tracking-[0.18em]">{c.short}</p>
                    <h3 className="relative max-w-[440px] text-[1.75rem] leading-[1.15] tracking-[-0.025em] md:text-[2.25rem]">
                      <span className="text-white/65">
                        {t("as")} <span className="text-white">{c.title}</span> {t("at")}
                      </span>{" "}
                      <span className="text-white">{c.name}.</span>
                      <span className="mt-3 block text-[15px] leading-relaxed tracking-normal text-white/80 md:text-base">
                        {l(c.summary, locale)}
                      </span>
                    </h3>
                    <dl className="relative grid grid-cols-2 gap-6">
                      <div>
                        <dt className="sr-only">{t("start")}</dt>
                        <dd className="text-[2.6rem] font-light leading-none tracking-[-0.03em] md:text-[3rem]">
                          {c.start}
                        </dd>
                        <dd className="mt-3 text-[15px] text-white/85">
                          {t("until", { end: c.end ?? tc("today") })}
                        </dd>
                      </div>
                      <div>
                        <dt className="sr-only">{t("projects", { count: owned.length })}</dt>
                        <dd className="text-[2.6rem] font-light leading-none tracking-[-0.03em] md:text-[3rem]">
                          {owned.length}
                        </dd>
                        <dd className="mt-3 text-[15px] text-white/85">
                          {t("projects", { count: owned.length })}: {owned.map((p) => p.name).join(", ")}
                        </dd>
                      </div>
                    </dl>
                  </div>
                  <div aria-hidden className={`relative hidden overflow-hidden md:block ${colors.panel}`}>
                    <LineArt shape="wave" lines={16} className="absolute inset-0 size-full opacity-60 mix-blend-screen" />
                    <span className="absolute bottom-6 right-8 font-serif text-[9rem] leading-none text-white/15">
                      {c.short.slice(0, 2)}
                    </span>
                  </div>
                </article>
              );
            })}
          </CarouselTrack>
        </Reveal>
      </div>
    </section>
  );
}
