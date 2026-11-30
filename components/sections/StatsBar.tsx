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
    <section aria-label={t("label")} className="border-line border-b">
      <Container frame>
        <Reveal className="flex flex-col gap-5 px-4 py-8 sm:px-7 lg:flex-row lg:items-center lg:gap-10">
          <p className="text-ink shrink-0 text-[17px]">{t("label")}</p>
          {/* A table: every stat is a [label | chip] pair on a subgrid, so labels share one column
              and the chips line up vertically. Long labels may wrap on narrow phones. */}
          <dl className="grid grid-cols-[repeat(2,auto_auto)] justify-start gap-x-8 gap-y-4 sm:grid-cols-[repeat(3,auto_auto)] lg:grid-cols-[repeat(5,auto_auto)]">
            {stats.map((s) => (
              <div key={s.label} className="col-span-2 grid grid-cols-subgrid items-center gap-x-2.5">
                <dt className="text-muted text-[13px]">{s.label}</dt>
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
