"use client";

import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

const LABEL: Record<string, string> = { de: "Deutsch", en: "English" };

/**
 * Segmented DE | EN toggle. The active language is a raised white pill (aria-current),
 * the other one is the option you can switch to; switching keeps the current #anchor.
 */
export function LanguageToggle({ size = "md", className }: { size?: "md" | "lg"; className?: string }) {
  const locale = useLocale();
  const t = useTranslations("nav");
  const router = useRouter();

  return (
    <div
      role="group"
      aria-label={t("language")}
      className={cn("inline-flex rounded-[6px] border border-line bg-card-strong p-0.5", className)}
    >
      {routing.locales.map((l) => {
        const active = l === locale;
        const href = `/${l}/`;
        return (
          <a
            key={l}
            href={href}
            hrefLang={l}
            lang={l}
            title={LABEL[l]}
            aria-label={LABEL[l]}
            aria-current={active ? "true" : undefined}
            onClick={(e) => {
              e.preventDefault();
              if (!active) router.push(href + window.location.hash);
            }}
            className={cn(
              "grid place-items-center rounded-[4px] font-medium uppercase tracking-[0.04em] transition-colors duration-200",
              size === "md" ? "h-8 min-w-11 px-2.5 text-[13px]" : "h-11 flex-1 px-4 text-[15px]",
              active
                ? "cursor-default bg-white text-ink shadow-[0_1px_2px_rgba(0,0,0,0.08),0_0_0_1px_rgba(0,0,0,0.04)]"
                : "text-muted hover:text-ink",
            )}
          >
            {l}
          </a>
        );
      })}
    </div>
  );
}
