import type { Project } from "./types";

/** Newest first. Period = time at the company, not exact project dates. */
export const projects: Project[] = [
  {
    id: "bsh",
    name: "BSH",
    companyId: "neteleven",
    summary: {
      de: "Full-Stack-Entwicklung für die E-Commerce-Plattform.",
      en: "Full-stack development for the e-commerce platform.",
    },
    industry: { de: "E-Commerce", en: "E-commerce" },
    tags: ["E-Commerce", "Full-stack"],
    url: { de: "https://www.bosch-home.com/", en: "https://www.bosch-home.com/" },
  },
  {
    id: "credit-suisse",
    name: "Credit Suisse",
    companyId: "evana",
    summary: {
      de: "Plugins, Microservices mit Event-Architektur, Rule Engine und REST-APIs. Credit Suisse gehört heute zur UBS.",
      en: "Plugins, event-driven microservices, a rule engine and REST APIs. Credit Suisse is now part of UBS.",
    },
    industry: { de: "Banking", en: "Banking" },
    tags: ["Golang", "Microservices", "Event-driven", "Rule engine", "REST API", "Azure", "RabbitMQ"],
    url: { de: "https://www.ubs.com/de/de.html", en: "https://www.ubs.com/de/de.html" },
    linkLabel: { de: "Zur UBS-Website", en: "Visit the UBS website" },
  },
  {
    id: "festo",
    name: "Festo",
    companyId: "arithnea",
    summary: {
      de: "Frontend und Backend für den gesamten E-Commerce von Festo.",
      en: "Frontend and backend for Festo's entire e-commerce.",
    },
    industry: { de: "E-Commerce", en: "E-commerce" },
    tags: ["E-Commerce", "Full-stack"],
    url: { de: "https://www.festo.com/de/de", en: "https://www.festo.com/de/en" },
  },
  {
    id: "lotto-thueringen",
    name: "Lotto Thüringen",
    companyId: "arithnea",
    summary: {
      de: "Frontend für die Glücksspiel-Plattform mit Angular 8.",
      en: "Frontend for the lottery platform, built with Angular 8.",
    },
    industry: { de: "Glücksspiel", en: "Lottery" },
    tags: ["Angular 8", "Frontend"],
    url: {
      de: "https://www.lotto-thueringen.de/lotto-6aus49/systemspiel/systemspiel.html",
      en: "https://www.lotto-thueringen.de/lotto-6aus49/systemspiel/systemspiel.html",
    },
  },
  {
    id: "mercedes-me",
    name: "Mercedes me",
    companyId: "mediaman",
    summary: {
      de: "UI-Komponenten für die Mercedes me App mit Angular 6.",
      en: "UI components for the Mercedes me app, built with Angular 6.",
    },
    industry: { de: "Automotive", en: "Automotive" },
    tags: ["Angular 6", "Frontend"],
    url: {
      de: "https://www.me.mercedes-benz.li/passengercars/services/mercedes-me/me-app.html",
      en: "https://www.me.mercedes-benz.li/passengercars/services/mercedes-me/me-app.html",
    },
  },
];
