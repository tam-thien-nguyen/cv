export type Localized = { de: string; en: string };

export interface Profile {
  name: string;
  role: string;
  email: string;
  birthYear: number; // kept in data only — never rendered
  university: string;
  /** Year the Bachelor's studies began (institution not stated by the owner). */
  studyStart: number;
  /** Year of the Master's degree at `university`. */
  masterYear: number;
  /** Public Xing profile, the only social link shown on the site. */
  xing: string;
  location: Localized;
  careerStart: number;
  /** Production URL (Vercel). Change it when a custom domain is attached. */
  siteUrl: string;
  portrait: { src: string; width: number; height: number };
  avatar: { src: string; width: number; height: number };
}

export interface Company {
  id: string;
  name: string;
  short: string;
  start: number;
  end: number | null; // null = today
  title: string;
  summary: Localized;
}

export interface Project {
  id: string;
  name: string;
  companyId: string;
  summary: Localized;
  industry: Localized;
  tags: string[];
  /** Live site of the product (owner-provided). Without it the card links to a mailto instead. */
  url?: Localized;
  /** Link text when the site belongs to another brand (e.g. Credit Suisse → UBS). Default: "{name} live ansehen". */
  linkLabel?: Localized;
}

export interface Certificate {
  id: string;
  name: string;
  detail: Localized;
}

export interface StackItem {
  name: string;
  mark: string; // short monogram shown in the tile
  role: Localized;
}

export interface StackCategory {
  id: "frontend" | "backend" | "quality";
  label: Localized;
  items: StackItem[];
}
