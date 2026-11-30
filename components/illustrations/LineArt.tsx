import { useId } from "react";
import { cn } from "@/lib/utils";

type Shape = "wave" | "rise" | "fan";

/** Bundle of thin mint → lime curves, the signature decoration of the layout. */
export function LineArt({
  shape = "wave",
  lines = 9,
  className,
}: {
  shape?: Shape;
  lines?: number;
  className?: string;
}) {
  const gid = useId();
  const paths = Array.from({ length: lines }, (_, i) => {
    const o = i * 9;
    switch (shape) {
      case "rise":
        return `M0 ${300 - o} C 250 ${300 - o}, 380 ${120 - o * 1.4}, 600 ${40 - o * 0.4}`;
      case "fan":
        return `M600 ${40 + o * 3} C 420 ${80 + o * 3}, 260 ${190 + o * 1.5}, 0 ${300 - o * 0.5}`;
      default:
        return `M0 ${40 + o} C 200 ${60 + o}, 300 ${220 + o * 0.6}, 600 ${200 - o * 0.3}`;
    }
  });

  return (
    <svg viewBox="0 0 600 300" preserveAspectRatio="none" aria-hidden className={cn("pointer-events-none", className)}>
      <defs>
        <linearGradient id={gid} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="var(--color-mint)" />
          <stop offset="1" stopColor="var(--color-lime)" />
        </linearGradient>
      </defs>
      {paths.map((d, i) => (
        <path
          key={i}
          d={d}
          fill="none"
          stroke={`url(#${gid})`}
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          opacity={0.35 + (i / lines) * 0.55}
        />
      ))}
    </svg>
  );
}
