import { setRequestLocale } from "next-intl/server";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Companies } from "@/components/sections/Companies";
import { StatsBar } from "@/components/sections/StatsBar";
import { Experience } from "@/components/sections/Experience";
import { Education } from "@/components/sections/Education";
import { Projects } from "@/components/sections/Projects";
import { Stack } from "@/components/sections/Stack";
import { CtaBand } from "@/components/sections/CtaBand";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";
import { profile } from "@/content/profile";
import { companies } from "@/content/experience";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    email: `mailto:${profile.email}`,
    url: `${profile.siteUrl}/${locale}/`,
    image: `${profile.siteUrl}${profile.portrait.src}`,
    worksFor: { "@type": "Organization", name: companies[0].name },
    alumniOf: { "@type": "CollegeOrUniversity", name: profile.university },
    sameAs: [profile.xing],
    address: { "@type": "PostalAddress", addressLocality: "Frankfurt am Main", addressCountry: "DE" },
  };

  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Companies />
        <StatsBar />
        <Experience />
        <Education />
        <Projects />
        <Stack />
        <CtaBand />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
    </>
  );
}
