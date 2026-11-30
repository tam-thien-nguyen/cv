import type { StackCategory } from "./types";

export const stack: StackCategory[] = [
  {
    id: "frontend",
    label: { de: "Frontend", en: "Frontend" },
    items: [
      { name: "React", mark: "Re", role: { de: "UI-Komponenten", en: "UI components" } },
      { name: "TypeScript", mark: "TS", role: { de: "Typisierung", en: "Type safety" } },
      { name: "JavaScript", mark: "JS", role: { de: "Sprache", en: "Language" } },
      { name: "HTML", mark: "<>", role: { de: "Markup", en: "Markup" } },
      { name: "SCSS", mark: "Sc", role: { de: "Styling", en: "Styling" } },
      { name: "Responsive Web", mark: "Rw", role: { de: "Alle Geräte", en: "Every device" } },
    ],
  },
  {
    id: "backend",
    label: { de: "Backend", en: "Backend" },
    items: [
      { name: "Node.js", mark: "No", role: { de: "Services", en: "Services" } },
      { name: "Golang", mark: "Go", role: { de: "Services", en: "Services" } },
      { name: "GraphQL", mark: "Gq", role: { de: "APIs", en: "APIs" } },
      { name: "Microservices", mark: "Ms", role: { de: "Architektur", en: "Architecture" } },
    ],
  },
  {
    id: "quality",
    label: { de: "Testing & DevOps", en: "Testing & DevOps" },
    items: [
      { name: "Playwright", mark: "Pw", role: { de: "E2E-Tests", en: "E2E tests" } },
      { name: "Docker", mark: "Dk", role: { de: "Container", en: "Containers" } },
    ],
  },
];
