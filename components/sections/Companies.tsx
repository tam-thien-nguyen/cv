import { useTranslations } from "next-intl";
import { ButtonLink, Container } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { companies } from "@/content/experience";
import { projects } from "@/content/projects";
import { cn } from "@/lib/utils";

// Typographic wordmarks (text only — no real logos).
const wordmark: Record<string, string> = {
  neteleven: "text-[19px] font-semibold lowercase tracking-[-0.04em]",
  evana: "font-serif text-[22px] tracking-[0.01em]",
  arithnea: "text-[13px] font-semibold uppercase tracking-[0.26em]",
  mediaman: "font-mono text-[15px] font-medium tracking-[-0.02em]",
  bsh: "text-[20px] font-bold tracking-[0.06em]",
  "credit-suisse": "font-serif text-[18px] italic",
  festo: "text-[18px] font-bold uppercase tracking-[0.04em]",
  "lotto-thueringen": "text-[15px] font-semibold tracking-[-0.01em]",
  "mercedes-me": "font-serif text-[18px] tracking-[0.02em]",
};

export function Companies() {
  const t = useTranslations("companies");
  const cells = [
    ...companies.map((c) => ({ id: c.id, name: c.short, kind: "company" as const })),
    ...projects.map((p) => ({ id: p.id, name: p.name, kind: "client" as const })),
  ];
  // pad to a full 4-column grid with empty tiles, like the reference
  const padded = [...cells, ...Array.from({ length: (4 - (cells.length % 4)) % 4 }, () => null)];

  return (
    <section aria-label={t("cta")} className="border-y border-line">
      <Container frame className="grid grid-cols-1 lg:grid-cols-[360px_1fr]">
        <Reveal className="flex flex-col justify-between gap-10 border-b border-line px-4 py-8 sm:px-7 lg:border-b-0 lg:border-r">
          <p className="text-[1.45rem] leading-[1.25] tracking-[-0.02em] text-second">
            {t.rich("statement", { b: (chunks) => <span className="text-ink">{chunks}</span> })}
          </p>
          <ButtonLink href="#experience" className="w-fit">
            {t("cta")}
          </ButtonLink>
        </Reveal>
        <ul className="grid grid-cols-3 gap-2 p-2 sm:grid-cols-4 sm:gap-3 sm:p-3">
          {padded.map((cell, i) => (
            <li key={cell?.id ?? `empty-${i}`} className={cell ? undefined : "hidden sm:block"}>
              <Reveal
                delay={(i % 4) * 0.05}
                className="grid aspect-square place-items-center rounded-md border border-card-line/70 bg-card px-1.5 text-center sm:aspect-[1.04] sm:px-3"
              >
                {cell && (
                  <span className={cn("origin-center scale-[0.8] sm:scale-100", cell.kind === "company" ? "text-ink" : "text-ink-soft/80", wordmark[cell.id])}>
                    {cell.name}
                  </span>
                )}
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
