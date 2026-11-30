import { useTranslations } from "next-intl";
import { ButtonLink, Container } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { LineArt } from "@/components/illustrations/LineArt";
import { profile } from "@/content/profile";

export function CtaBand() {
  const t = useTranslations("cta");

  return (
    <section id="cta" aria-labelledby="cta-title" className="relative overflow-hidden border-y border-line">
      <LineArt shape="fan" lines={14} className="absolute -bottom-6 right-0 h-[220px] w-[60%] md:w-[38%]" />
      <Container frame className="relative">
        <div className="flex flex-col gap-8 px-4 py-20 sm:px-6 md:flex-row md:items-center md:justify-between md:px-12 md:py-24">
          <Reveal>
            <h2 id="cta-title"className="font-serif text-[2.2rem] leading-[1.1] tracking-[-0.02em] text-ink md:text-[2.5rem]">
              {t("headline")}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-wrap gap-2">
            <ButtonLink href="#projects" variant="outline">
              {t("secondary")}
            </ButtonLink>
            <ButtonLink href={`mailto:${profile.email}`}>{t("primary")}</ButtonLink>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
