import type { LucideIcon } from "lucide-react";
import { Award, BookOpen, BriefcaseBusiness, GraduationCap, MapPin } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { ButtonLink, Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/content/profile";
import { certificates } from "@/content/certificates";
import { l } from "@/lib/utils";

export function Education() {
  const t = useTranslations("education");
  const locale = useLocale();

  const items: { icon: LucideIcon; value: string; label: string }[] = [
    { icon: BookOpen, value: String(profile.studyStart), label: t("bachelor") },
    {
      icon: GraduationCap,
      value: String(profile.masterYear),
      label: t("master", { university: profile.university }),
    },
    { icon: MapPin, value: "Frankfurt", label: t("location") },
    { icon: BriefcaseBusiness, value: String(profile.careerStart), label: t("since") },
  ];

  return (
    <section aria-labelledby="education-title">
      <Container frame>
        <SectionHeading
          id="education-title"
          title={t("title")}
          subtitle={t("subtitle")}
          actions={<ButtonLink href={`mailto:${profile.email}`}>{t("cta")}</ButtonLink>}
          className="md:pb-24"
        />
        {/* gap-px over bg-line draws the hairlines between cells at every column count */}
        <ul className="border-line bg-line grid grid-cols-1 gap-px border-t sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, value, label }, i) => (
            <li key={label} className="bg-canvas px-4 py-8 sm:px-10 sm:py-10">
              <Reveal delay={i * 0.08}>
                <Icon aria-hidden className="text-faint size-5" strokeWidth={1.5} />
                <p className="text-ink mt-6 text-[2rem] leading-none font-light tracking-[-0.03em] sm:mt-8 md:text-[2.25rem]">
                  {value}
                </p>
                <p className="text-muted mt-3 text-base">{label}</p>
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="border-line border-t">
          <Reveal>
            <h3 className="text-faint px-4 py-6 text-[15px] font-medium sm:px-10">{t("certificates")}</h3>
          </Reveal>
          <ul className="border-line bg-line grid grid-cols-1 gap-px border-t sm:grid-cols-3">
            {certificates.map((c, i) => (
              <li key={c.id} className="bg-canvas px-4 py-8 sm:px-10 sm:py-10">
                <Reveal delay={i * 0.08}>
                  <Award aria-hidden className="text-faint size-5" strokeWidth={1.5} />
                  <p className="text-ink mt-6 text-[1.25rem] leading-snug font-medium tracking-[-0.02em]">
                    {c.name}
                  </p>
                  <p className="text-muted mt-2 text-base">{l(c.detail, locale)}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
