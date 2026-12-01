import type { ComponentProps, ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

/** Content column. `frame` draws the vertical hairlines at both edges (desktop). */
export function Container({
  frame = false,
  className,
  ...props
}: ComponentProps<"div"> & { frame?: boolean }) {
  return (
    <div
      // 1088px column, but never closer than --gutter to the window edges (tablet and up)
      className={cn(
        "mx-auto w-full max-w-[min(1088px,calc(100%-2*var(--gutter)))]",
        frame && "md:border-line md:border-x",
        className,
      )}
      {...props}
    />
  );
}

type Variant = "primary" | "outline";

const buttonBase =
  "inline-flex min-h-10 items-center justify-center gap-2 rounded-[4px] px-4 text-[15px] font-medium transition-colors duration-200";
const buttonVariant: Record<Variant, string> = {
  primary: "bg-ink text-white hover:bg-ink-soft",
  outline: "border border-line bg-white text-ink hover:bg-card",
};

export function ButtonLink({
  variant = "primary",
  chevron = variant === "primary",
  className,
  children,
  ...props
}: ComponentProps<"a"> & { variant?: Variant; chevron?: boolean }) {
  return (
    <a className={cn(buttonBase, buttonVariant[variant], "group", className)} {...props}>
      {children}
      {chevron && (
        <ChevronRight
          aria-hidden
          className="size-3.5 opacity-70 transition-transform duration-200 group-hover:translate-x-0.5"
        />
      )}
    </a>
  );
}

export function Button({
  variant = "primary",
  type = "button",
  className,
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  return (
    <button
      type={type}
      className={cn(
        buttonBase,
        buttonVariant[variant],
        "disabled:cursor-not-allowed disabled:opacity-70",
        className,
      )}
      {...props}
    />
  );
}

export function TextLink({ className, children, ...props }: ComponentProps<"a">) {
  return (
    <a
      className={cn(
        "group text-accent hover:text-ink inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium",
        className,
      )}
      {...props}
    >
      {children}
      <ChevronRight
        aria-hidden
        className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
      />
    </a>
  );
}

/** Green monospace number chip ("21,208"). */
export function NumberChip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "bg-accent-soft text-accent inline-flex h-6 items-center rounded-[3px] px-2 font-mono text-[13px] tabular-nums",
        className,
      )}
    >
      {children}
    </span>
  );
}

/**
 * Section heading: green accent bar on the left frame line, a dark first sentence
 * and an optional grey second sentence, with actions on the right.
 */
export function SectionHeading({
  id,
  title,
  subtitle,
  actions,
  className,
}: {
  id: string;
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-8 px-4 pt-24 pb-12 sm:px-6 md:flex-row md:items-end md:justify-between md:px-12 md:pt-40 md:pb-14",
        className,
      )}
    >
      <Reveal className="relative">
        <span aria-hidden className="bg-accent absolute top-2 -left-12 hidden h-6 w-0.5 md:block" />
        <h2
          id={id}
          className="max-w-[720px] text-[1.85rem] leading-[1.12] font-medium tracking-[-0.03em] md:text-[2.3rem]"
        >
          <span className="text-ink">{title}</span>
          {subtitle && <span className="text-second block">{subtitle}</span>}
        </h2>
      </Reveal>
      {actions && (
        <Reveal delay={0.1} className="flex shrink-0 items-center gap-3">
          {actions}
        </Reveal>
      )}
    </div>
  );
}

/** Field of faint dots used as side decoration (footer, carousels). */
export function DotField({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute bg-[radial-gradient(#d4d4d0_1px,transparent_1px)] [mask-image:radial-gradient(closest-side,#000,transparent)] [background-size:14px_14px]",
        className,
      )}
    />
  );
}
