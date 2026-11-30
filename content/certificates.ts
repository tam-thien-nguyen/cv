import type { Certificate } from "./types";

/** Owner-provided (2026-11-30). No dates, scores or issuers beyond what the owner gave. */
export const certificates: Certificate[] = [
  {
    id: "cmmi",
    name: "Introduction to CMMI for Development",
    detail: { de: "Zertifikat", en: "Certificate" },
  },
  {
    id: "teaching-methodology",
    name: "Teaching Methodology",
    detail: { de: "Crane House Institute, Kentucky (USA)", en: "Crane House Institute, Kentucky (USA)" },
  },
  {
    id: "ielts",
    name: "IELTS",
    detail: { de: "Englisch-Sprachtest", en: "English language test" },
  },
];
