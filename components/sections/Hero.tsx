import Image from "next/image";
import { useTranslations } from "next-intl";
import { ChevronRight } from "lucide-react";
import { ButtonLink, Container, NumberChip } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { DocsWindow } from "@/components/illustrations/DocsWindow";
import { profile } from "@/content/profile";

export function Hero() {
  const t = useTranslations("hero");
  const tc = useTranslations("common");

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <Container className="relative px-4 pb-16 pt-14 md:px-0 md:pb-0 md:pt-20 lg:min-h-[960px]">
        <div className="relative z-10 max-w-[420px]">
          <Reveal onMount>
            <a
              href="#experience"
              className="inline-flex items-center gap-2.5 rounded-[4px] border border-line bg-white py-1 pl-2.5 pr-1.5 text-[13px] text-ink-soft transition-colors hover:bg-card"
            >
              {t("badge")}
              <NumberChip className="gap-1.5">
                {profile.careerStart} → {tc("today")}
                <ChevronRight aria-hidden className="size-3" />
              </NumberChip>
            </a>
          </Reveal>
          <Reveal onMount delay={0.06}>
            <h1
              id="hero-title"
              className="mt-5 font-serif text-[2.9rem] font-normal leading-[1.04] tracking-[-0.025em] text-ink md:text-[3.35rem]"
            >
              {t("headline")}
            </h1>
          </Reveal>
          <Reveal onMount delay={0.12}>
            <p className="mt-6 text-[17px] leading-[1.45] text-muted">
              {t.rich("subtitle", { b: (chunks) => <strong className="font-medium text-ink">{chunks}</strong> })}
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              <ButtonLink href="#contact">{t("cta")}</ButtonLink>
              <ButtonLink href="#projects" variant="outline">
                {t("secondary")}
              </ButtonLink>
            </div>
            <p className="mt-8 flex items-center gap-2.5 text-[15px] text-ink-soft">
              <Image
                src={profile.avatar.src}
                width={24}
                height={24}
                alt=""
                className="size-6 rounded-full object-cover ring-1 ring-line"
                priority
              />
              {profile.name} · {t("location")}
            </p>
          </Reveal>
        </div>

        {/* glow along the window's top edge (outside the masked window so it isn't clipped) */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-[calc(38%+60px)] top-[262px] hidden h-28 w-[900px] rounded-full bg-[linear-gradient(90deg,#bfe4ff,#c4f5dd,#e8fbb5)] opacity-80 blur-3xl lg:block"
        />
        <Reveal
          onMount
          delay={0.25}
          y={32}
          className="fade-window relative mt-14 w-[680px] max-w-none sm:w-[860px] lg:absolute lg:left-[38%] lg:top-[300px] lg:mt-0 lg:w-[900px]"
        >
          <div aria-hidden>
            <DocsWindow />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
