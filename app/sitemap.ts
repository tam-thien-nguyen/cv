import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";
import { routing } from "@/i18n/routing";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return routing.locales.map((locale) => ({
    url: `${profile.siteUrl}/${locale}/`,
    alternates: {
      languages: Object.fromEntries(routing.locales.map((l) => [l, `${profile.siteUrl}/${l}/`])),
    },
  }));
}
