import { useLocale, useTranslations } from "next-intl";
import { ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { stack } from "@/content/stack";
import { companies } from "@/content/experience";
import { profile } from "@/content/profile";

export function Faq() {
  const t = useTranslations("faq");
  const locale = useLocale();
  const list = (i: number) =>
    new Intl.ListFormat(locale, { style: "long", type: "conjunction" }).format(
      stack[i].items.map((x) => x.name),
    );
  const current = companies[0];

  const items = [
    { q: t("q1"), a: t("a1", { frontend: list(0), backend: list(1), quality: list(2) }) },
    { q: t("q2"), a: t("a2", { start: current.start, title: current.title, company: current.name }) },
    { q: t("q3"), a: t("a3") },
    {
      q: t("q4"),
      a: t("a4", {
        university: profile.university,
        studyStart: profile.studyStart,
        masterYear: profile.masterYear,
      }),
    },
    { q: t("q5"), a: t("a5", { email: profile.email }) },
  ];

  return (
    <section id="faq" aria-labelledby="faq-title" className="border-line border-b">
      <Container frame className="px-4 pt-24 pb-24 sm:px-6 md:pt-32 md:pb-20">
        <div className="mx-auto max-w-[768px]">
          <Reveal>
            <h2 id="faq-title" className="text-[1.85rem] font-medium tracking-[-0.03em] md:text-[2.15rem]">
              {t("title")}
            </h2>
          </Reveal>
          <ul className="mt-8">
            {items.map((item, i) => (
              <li key={item.q} className="border-line border-b">
                <Reveal delay={i * 0.04}>
                  {/* shared `name` makes the native accordion exclusive: opening one item closes the others */}
                  <details name="faq" className="group">
                    <summary className="text-ink flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-[17px] [&::-webkit-details-marker]:hidden">
                      {item.q}
                      <ChevronDown
                        aria-hidden
                        className="text-faint size-4 shrink-0 transition-transform duration-200 group-open:rotate-180"
                      />
                    </summary>
                    <p className="text-muted pr-10 pb-6 text-base leading-relaxed">
                      {item.a.includes(profile.email) ? (
                        <>
                          {item.a.split(profile.email)[0]}
                          <a
                            href={`mailto:${profile.email}`}
                            className="text-accent underline-offset-4 hover:underline"
                          >
                            {profile.email}
                          </a>
                          {item.a.split(profile.email)[1]}
                        </>
                      ) : (
                        item.a
                      )}
                    </p>
                  </details>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
