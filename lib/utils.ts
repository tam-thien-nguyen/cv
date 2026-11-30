import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Localized } from "@/content/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Pick the string for the active locale (German is the fallback). */
export function l(value: Localized, locale: string): string {
  return locale === "en" ? value.en : value.de;
}
