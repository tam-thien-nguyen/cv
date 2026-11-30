import { useTranslations } from "next-intl";
import { Container, NumberChip } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { CountUp } from "@/components/ui/CountUp";
import { profile } from "@/content/profile";
import { companies } from "@/content/experience";
import { projects } from "@/content/projects";
import { stack } from "@/content/stack";

export function StatsBar() {
  const t = useTranslations("stats");
  const stats = [
    { label: t("years"), value: new Date().getFullYear() - profile.careerStart },
    { label: t("companies"), value: companies.length },
    { label: t("projects"), value: projects.length },
    { label: t("technologies"), value: stack.reduce((n, c) => n + c.items.length, 0) },
    { label: t("industries"), value: new Set(projects.map((p) => p.industry.en)).size },
  ];

  return (
    <section aria-label={t("label")} className="border-b border-line">
      <Container frame>
        <Reveal className="flex flex-col gap-5 px-4 py-8 sm:px-7 lg:flex-row lg:items-center lg:gap-10">
          <p className="shrink-0 text-[17px] text-ink">{t("label")}</p>
          <dl className="grid grid-cols-2 gap-x-8 gap-y-4 sm:flex sm:flex-wrap sm:gap-x-8">
            {stats.map((s) => (
              <div key={s.label} className="flex items-center gap-2.5">
                <dt className="text-[13px] text-muted">{s.label}</dt>
                <dd>
                  <NumberChip>
                    <CountUp to={s.value} />
                  </NumberChip>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
