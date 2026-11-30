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
    {
      icon: Code2,
      title: t("cardFrontend"),
      text: stack[0].items
        .slice(0, 4)
        .map((i) => i.name)
        .join(", "),
    },
    { icon: Server, title: t("cardBackend"), text: stack[1].items.map((i) => i.name).join(", ") },
    { icon: FlaskConical, title: t("cardQuality"), text: stack[2].items.map((i) => i.name).join(", ") },
    { icon: Boxes, title: t("cardProjects"), text: t("cardProjectsText", { count: projects.length }) },
  ];

  return (
    <div className="relative">
      <div className="border-line relative flex overflow-hidden rounded-xl border bg-white shadow-[0_0_0_4px_rgba(255,255,255,0.7),0_20px_50px_-20px_rgba(12,140,94,0.18)]">
        {/* sidebar */}
        <aside className="border-line/80 hidden w-[205px] shrink-0 border-r px-3 py-4 sm:block">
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
                    ? "bg-accent-soft text-accent flex items-center gap-2 rounded-md px-2 py-1.5 font-medium"
                    : "text-ink-soft flex items-center gap-2 px-2 py-1.5"
                }
              >
                <Icon aria-hidden className="size-3.5" />
                {label}
              </li>
            ))}
          </ul>
          <p className="border-line text-faint mt-5 border-t px-2 pt-4 text-[11px] font-medium">
            {t("groupCompanies")}
          </p>
          <ul className="text-muted/80 mt-1 space-y-0.5 text-[12.5px]">
            {companies.map((c) => (
              <li key={c.id} className="flex items-center gap-2 px-2 py-1.5">
                <span className="border-line size-3 rounded-[3px] border" />
                {c.short}
              </li>
            ))}
          </ul>
          <p className="border-line text-faint mt-4 border-t px-2 pt-4 text-[11px] font-medium">
            {t("groupProjects")}
          </p>
          <ul className="text-faint mt-1 space-y-0.5 text-[12.5px]">
            {projects.map((p) => (
              <li key={p.id} className="flex items-center gap-2 px-2 py-1.5">
                <span className="border-line size-3 rounded-[3px] border" />
                {p.name}
              </li>
            ))}
          </ul>
        </aside>

        {/* main */}
        <div className="min-w-0 flex-1 px-6 pb-10 sm:px-10">
          {/* tabs hidden on mobile: on a phone they read as a real, tappable menu (owner, 2026-11-30) */}
          <div className="border-line hidden h-14 items-center gap-5 border-b text-[12.5px] sm:flex">
            <span className="text-accent relative flex h-full items-center font-medium">
              {t("tabProfile")}
              <span className="bg-accent absolute inset-x-0 bottom-0 h-0.5" />
            </span>
            <span className="text-ink-soft">{t("tabProjects")}</span>
            <span className="text-ink-soft">{t("tabStack")}</span>
            <span className="border-line bg-card text-faint ml-auto hidden w-56 items-center gap-2 rounded-md border px-2.5 py-1.5 lg:flex">
              <Search aria-hidden className="size-3.5" /> {t("search")}
            </span>
          </div>
          <p className="text-accent mt-8 text-[12.5px] font-medium">{t("eyebrow")}</p>
          <p className="text-ink mt-1 text-xl font-medium tracking-[-0.02em]">{profile.name}</p>
          <p className="text-muted mt-1.5 text-[13px]">
            {t("intro")} · {l(profile.location, locale)}
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {cards.map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <div className="dot-grid border-accent/10 bg-accent-soft/50 grid h-[118px] place-items-center rounded-lg border">
                  <span className="border-accent/20 text-accent grid size-14 place-items-center rounded-xl border bg-white/70 shadow-[0_8px_20px_-10px_rgba(12,140,94,0.4)]">
                    <Icon aria-hidden className="size-6" strokeWidth={1.5} />
                  </span>
                </div>
                <p className="text-ink mt-3 text-[13px] font-medium">{title}</p>
                <p className="text-muted mt-1 text-[12px] leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
