import type { ReactNode } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Container, DotField } from "@/components/ui/primitives";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { Reveal } from "@/components/ui/Reveal";
import { NAV_ITEMS } from "@/lib/nav";
import { profile } from "@/content/profile";

export function Footer() {
  const t = useTranslations("footer");
  const tn = useTranslations("nav");
  const tc = useTranslations("common");
  const locale = useLocale();
  const year = new Date().getFullYear();
  const linkCls = "text-[15px] text-ink transition-colors hover:text-accent";

  return (
    <footer className="relative overflow-hidden">
      <DotField className="-left-10 top-24 h-72 w-56" />
      <DotField className="-right-10 top-24 h-72 w-56" />
      <Container className="relative px-4 md:px-0">
        <Reveal className="grid grid-cols-2 gap-10 pb-16 pt-20 md:grid-cols-[1.6fr_1fr_1fr] md:pt-24">
          <div className="col-span-2 flex flex-col justify-between gap-10 md:col-span-1">
            <a href={`/${locale}/`} className="block w-fit" aria-label={tn("home")}>
              <Image
                src="/images/logo.png"
                width={256}
                height={256}
                alt={profile.name}
                className="size-24 rounded-[22px] shadow-[0_1px_2px_rgba(0,0,0,0.06),0_0_0_1px_var(--color-card-line)]"
              />
            </a>
            <p className="flex w-fit items-center gap-2 rounded-[4px] border border-line px-3 py-1.5 text-[14px] text-muted">
              <span className="size-2 rounded-full bg-mint" aria-hidden />
              {t("status")}
            </p>
          </div>
          <FooterCol title={t("navigation")}>
            {NAV_ITEMS.map((id) => (
              <li key={id}>
                <a href={`#${id}`} className={linkCls}>
                  {tn(id)}
                </a>
              </li>
            ))}
          </FooterCol>
          <FooterCol title={t("contact")}>
            <li>
              <a href="#contact" className={linkCls}>
                {t("form")}
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`} className={linkCls}>
                {t("email")}
              </a>
            </li>
            <li>
              <a href={profile.xing} target="_blank" rel="noopener noreferrer" className={linkCls}>
                {t("xing")}
                <span className="sr-only"> {tc("newTab")}</span>
              </a>
            </li>
          </FooterCol>
        </Reveal>

        <div className="flex flex-col gap-4 border-t border-line py-8 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            {t("copyright", { year })} {t("built")}
          </p>
          <LanguageToggle className="self-start sm:self-auto" />
        </div>
      </Container>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <p className="text-[15px] text-faint">{title}</p>
      <ul className="mt-6 space-y-5">{children}</ul>
    </div>
  );
}
