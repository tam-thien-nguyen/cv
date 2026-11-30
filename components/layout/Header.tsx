"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/primitives";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { profile } from "@/content/profile";
import { NAV_ITEMS } from "@/lib/nav";
import { cn } from "@/lib/utils";

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Lock page scroll on <html>, not <body>: <html> has `overflow-x: clip`, so body's overflow
  // isn't propagated to the viewport and `overflow: hidden` on body would turn body into the
  // scroll container. The sticky header would then pin to the top of the document (off-screen
  // when scrolled down), and closing the menu would jump back to the top.
  useEffect(() => {
    const root = document.documentElement;
    root.style.overflow = open ? "hidden" : "";
    return () => {
      root.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-white/90 backdrop-blur-md transition-colors duration-200",
        scrolled || open ? "border-line" : "border-transparent",
      )}
    >
      <a
        href="#main"
        className="focus:bg-ink sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:rounded focus:px-3 focus:py-2 focus:text-sm focus:text-white"
      >
        {t("skip")}
      </a>
      <Container className="grid h-16 grid-cols-[1fr_auto] items-center px-4 md:grid-cols-[1fr_auto_1fr] md:px-0">
        <a
          href={`/${locale}/`}
          aria-label={t("home")}
          className="flex min-h-11 items-center gap-2 justify-self-start"
        >
          <Image
            src="/images/logo-wordmark.png"
            width={471}
            height={274}
            alt={profile.name}
            priority
            className="h-11 w-auto"
          />
        </a>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="text-ink-soft flex items-center gap-7 text-[15px]">
            {NAV_ITEMS.map((id) => (
              <li key={id}>
                <a href={`#${id}`} className="hover:text-ink transition-colors">
                  {t(id)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 justify-self-end">
          <LanguageToggle className="hidden sm:inline-flex" />
          <a
            href="#contact"
            className="bg-ink hover:bg-ink-soft hidden min-h-9 items-center rounded-[4px] px-3.5 text-[15px] font-medium text-white transition-colors sm:inline-flex"
          >
            {t("contact")}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t("close") : t("menu")}
            className="grid size-11 place-items-center rounded-[4px] md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-line absolute inset-x-0 top-16 h-[calc(100dvh-4rem)] border-t bg-white md:hidden"
          >
            <div className="flex h-full flex-col px-4 py-6">
              <ul>
                {NAV_ITEMS.map((id) => (
                  <li key={id} className="border-line border-b">
                    <a
                      href={`#${id}`}
                      onClick={() => setOpen(false)}
                      className="flex min-h-14 items-center text-lg"
                    >
                      {t(id)}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col gap-3 pb-6">
                <LanguageToggle size="lg" className="flex w-full" />
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="bg-ink flex min-h-12 items-center justify-center rounded-[4px] text-[15px] font-medium text-white"
                >
                  {t("contact")}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
