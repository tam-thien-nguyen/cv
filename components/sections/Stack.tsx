import { useLocale, useTranslations } from "next-intl";
import { ButtonLink, Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { stack } from "@/content/stack";
import { l } from "@/lib/utils";

/** Tech stack as a grid of profile-style cards (one per technology). */
export function Stack() {
  const t = useTranslations("stack");
  const locale = useLocale();
  const items = stack.flatMap((cat) => cat.items.map((item) => ({ ...item, category: l(cat.label, locale) })));

  return (
    <section id="stack" aria-labelledby="stack-title">
      <Container frame>
        <SectionHeading
          id="stack-title"
          title={t("title")}
          actions={<ButtonLink href="#contact">{t("cta")}</ButtonLink>}
        />
        <ul className="grid grid-cols-1 gap-4 border-t border-line px-4 py-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <li key={item.name}>
              <Reveal delay={(i % 3) * 0.06}>
                <article className="flex h-full min-h-[150px] flex-col justify-between gap-8 rounded-md border border-card-line bg-card p-4">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden
                      className="grid size-12 shrink-0 place-items-center rounded-[5px] bg-card-strong font-mono text-[15px] font-semibold text-ink"
                    >
                      {item.mark}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[15px] text-ink">{item.name}</h3>
                      <p className="truncate text-[15px] text-muted">{item.category}</p>
                    </div>
                  </div>
                  <p className="text-[15px] leading-relaxed text-ink-soft">{l(item.role, locale)}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
