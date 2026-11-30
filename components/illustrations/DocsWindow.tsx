import { useLocale, useTranslations } from "next-intl";
import {
  Boxes,
  Briefcase,
  Code2,
  FlaskConical,
  FolderGit2,
  GraduationCap,
  Layers,
  Search,
  Server,
  Sparkles,
  User,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import { profile } from "@/content/profile";
import { companies } from "@/content/experience";
import { projects } from "@/content/projects";
import { stack } from "@/content/stack";
import { l } from "@/lib/utils";

/** Docs-style product window shown in the hero (decorative; duplicates page content). */
export function DocsWindow() {
  const t = useTranslations("window");
  const locale = useLocale();

  const nav: { icon: LucideIcon; label: string; active?: boolean }[] = [
    { icon: Sparkles, label: t("contact") },
    { icon: User, label: t("itemAbout"), active: true },
    { icon: Briefcase, label: t("itemCareer") },
    { icon: Layers, label: t("itemStack") },
    { icon: FolderGit2, label: t("itemProjects") },
    { icon: GraduationCap, label: t("itemEducation") },
  ];

  const cards: { icon: LucideIcon; title: string; text: string }[] = [
    { icon: Code2, title: t("cardFrontend"), text: stack[0].items.slice(0, 4).map((i) => i.name).join(", ") },
    { icon: Server, title: t("cardBackend"), text: stack[1].items.map((i) => i.name).join(", ") },
    { icon: FlaskConical, title: t("cardQuality"), text: stack[2].items.map((i) => i.name).join(", ") },
    { icon: Boxes, title: t("cardProjects"), text: t("cardProjectsText", { count: projects.length }) },
  ];

  return (
    <div className="relative">
      <div className="relative flex overflow-hidden rounded-xl border border-line bg-white shadow-[0_0_0_4px_rgba(255,255,255,0.7),0_20px_50px_-20px_rgba(12,140,94,0.18)]">
        {/* sidebar */}
        <aside className="hidden w-[205px] shrink-0 border-r border-line/80 px-3 py-4 sm:block">
          <div className="flex items-center gap-1.5 px-2 text-[15px] font-semibold tracking-[-0.03em]">
            <Image src="/images/logo.png" width={256} height={256} alt="" className="size-5 rounded-[5px]" />
            {profile.name}
          </div>
          <ul className="mt-6 space-y-0.5 text-[12.5px]">
            {nav.map(({ icon: Icon, label, active }) => (
              <li
                key={label}
                className={
                  active
                    ? "flex items-center gap-2 rounded-md bg-accent-soft px-2 py-1.5 font-medium text-accent"
                    : "flex items-center gap-2 px-2 py-1.5 text-ink-soft"
                }
              >
                <Icon aria-hidden className="size-3.5" />
                {label}
              </li>
            ))}
          </ul>
          <p className="mt-5 border-t border-line px-2 pt-4 text-[11px] font-medium text-faint">{t("groupCompanies")}</p>
          <ul className="mt-1 space-y-0.5 text-[12.5px] text-muted/80">
            {companies.map((c) => (
              <li key={c.id} className="flex items-center gap-2 px-2 py-1.5">
                <span className="size-3 rounded-[3px] border border-line" />
                {c.short}
              </li>
            ))}
          </ul>
          <p className="mt-4 border-t border-line px-2 pt-4 text-[11px] font-medium text-faint">{t("groupProjects")}</p>
          <ul className="mt-1 space-y-0.5 text-[12.5px] text-faint">
            {projects.map((p) => (
              <li key={p.id} className="flex items-center gap-2 px-2 py-1.5">
                <span className="size-3 rounded-[3px] border border-line" />
                {p.name}
              </li>
            ))}
          </ul>
        </aside>

        {/* main */}
        <div className="min-w-0 flex-1 px-6 pb-10 sm:px-10">
          <div className="flex h-14 items-center gap-5 border-b border-line text-[12.5px]">
            <span className="relative flex h-full items-center font-medium text-accent">
              {t("tabProfile")}
              <span className="absolute inset-x-0 bottom-0 h-0.5 bg-accent" />
            </span>
            <span className="text-ink-soft">{t("tabProjects")}</span>
            <span className="text-ink-soft">{t("tabStack")}</span>
            <span className="ml-auto hidden w-56 items-center gap-2 rounded-md border border-line bg-card px-2.5 py-1.5 text-faint lg:flex">
              <Search aria-hidden className="size-3.5" /> {t("search")}
            </span>
          </div>
          <p className="mt-8 text-[12.5px] font-medium text-accent">{t("eyebrow")}</p>
          <p className="mt-1 text-xl font-medium tracking-[-0.02em] text-ink">{profile.name}</p>
          <p className="mt-1.5 text-[13px] text-muted">
            {t("intro")} · {l(profile.location, locale)}
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {cards.map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <div className="dot-grid grid h-[118px] place-items-center rounded-lg border border-accent/10 bg-accent-soft/50">
                  <span className="grid size-14 place-items-center rounded-xl border border-accent/20 bg-white/70 text-accent shadow-[0_8px_20px_-10px_rgba(12,140,94,0.4)]">
                    <Icon aria-hidden className="size-6" strokeWidth={1.5} />
                  </span>
                </div>
                <p className="mt-3 text-[13px] font-medium text-ink">{title}</p>
                <p className="mt-1 text-[12px] leading-relaxed text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
