import type { Company } from "./types";

/** Newest first. */
export const companies: Company[] = [
  {
    id: "neteleven",
    name: "Neteleven GmbH",
    short: "Neteleven",
    start: 2023,
    end: null,
    title: "Senior Developer",
    summary: {
      de: "Full-Stack-Entwicklung für den E-Commerce von BSH.",
      en: "Full-stack development for BSH's e-commerce.",
    },
  },
  {
    id: "evana",
    name: "Evana GmbH",
    short: "Evana",
    start: 2020,
    end: 2023,
    title: "Senior Developer",
    summary: {
      de: "Backend-Microservices mit Event-Architektur für Credit Suisse.",
      en: "Event-driven backend microservices for Credit Suisse.",
    },
  },
  {
    id: "arithnea",
    name: "Arithnea GmbH (adesso AG)",
    short: "Arithnea",
    start: 2018,
    end: 2020,
    title: "Senior Developer",
    summary: {
      de: "E-Commerce für Festo und die Glücksspiel-Plattform von Lotto Thüringen.",
      en: "E-commerce for Festo and the lottery platform of Lotto Thüringen.",
    },
  },
  {
    id: "mediaman",
    name: "Media Man GmbH",
    short: "Media Man",
    start: 2017,
    end: 2018,
    title: "Web Developer",
    summary: {
      de: "UI-Komponenten für die Mercedes me App.",
      en: "UI components for the Mercedes me app.",
    },
  },
];

export function companyById(id: string): Company {
  const company = companies.find((c) => c.id === id);
  if (!company) throw new Error(`Unknown company: ${id}`);
  return company;
}
