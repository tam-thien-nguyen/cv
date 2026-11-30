import { useTranslations } from "next-intl";
import { Container, SectionHeading, TextLink } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/sections/ContactForm";
import { profile } from "@/content/profile";

/** Contact section: intro + email fallback on the left, the form in a beige card on the right. */
export function Contact() {
  const t = useTranslations("contact");

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-b border-line">
      <Container frame>
        <SectionHeading id="contact-title" title={t("title")} subtitle={t("subtitle")} />
        <div className="grid grid-cols-1 gap-10 border-t border-line px-4 py-10 sm:px-6 md:grid-cols-[1fr_1.4fr] md:gap-12 md:px-12 md:py-16">
          <Reveal>
            <p className="max-w-[360px] text-[17px] leading-[1.5] text-muted">{t("intro")}</p>
            <p className="mt-8 text-[15px] text-ink-soft">{t("emailAlt")}</p>
            <TextLink href={`mailto:${profile.email}`}>{profile.email}</TextLink>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-lg border border-card-line bg-card p-5 sm:p-6 md:p-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
