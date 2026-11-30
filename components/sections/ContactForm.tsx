"use client";

import { useCallback, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AlertCircle, CheckCircle2, ChevronRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/primitives";
import { profile } from "@/content/profile";
import {
  CONTACT_FIELDS,
  CONTACT_LIMITS,
  WEB3FORMS_ACCESS_KEY,
  WEB3FORMS_ENDPOINT,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactValues,
} from "@/lib/contact";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

const EASE = [0.22, 1, 0.36, 1] as const;
const TIMEOUT_MS = 15_000;

const inputCls =
  "w-full rounded-[4px] border border-faint/60 bg-white px-3 text-base text-ink transition-colors aria-invalid:border-danger";

/** Contact form posting to Web3Forms; swaps to a confirmation panel on success. */
export function ContactForm() {
  const t = useTranslations("contact");
  const reduce = useReducedMotion();
  const uid = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [sentName, setSentName] = useState("");
  const focusNameOnMount = useRef(false);

  const focusOnMount = useCallback((el: HTMLElement | null) => el?.focus(), []);
  const nameRef = useCallback((el: HTMLInputElement | null) => {
    if (el && focusNameOnMount.current) {
      el.focus();
      focusNameOnMount.current = false;
    }
  }, []);

  const id = (field: ContactField) => `${uid}-${field}`;
  const errorText = (field: ContactField) => {
    const key = errors[field];
    return key ? t(`errors.${key}`, { min: CONTACT_LIMITS.message.min }) : undefined;
  };
  const fieldProps = (field: ContactField) => ({
    id: id(field),
    name: field,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${id(field)}-error` : undefined,
  });

  function clearError(e: FormEvent<HTMLFormElement>) {
    const name = (e.target as HTMLInputElement).name as ContactField;
    if (!errors[name]) return;
    setErrors((prev) => {
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;

    const form = e.currentTarget;
    const data = new FormData(form);
    const values = Object.fromEntries(
      CONTACT_FIELDS.map((f) => [f, String(data.get(f) ?? "").trim()]),
    ) as ContactValues;

    const found = validateContact(values);
    setErrors(found);
    const firstInvalid = CONTACT_FIELDS.find((f) => found[f]);
    if (firstInvalid) {
      setStatus("idle");
      (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }

    // Honeypot ticked: a bot. Pretend success without sending anything.
    if (data.get("botcheck")) {
      setSentName(values.name);
      setStatus("success");
      return;
    }

    if (!WEB3FORMS_ACCESS_KEY) {
      console.error("Contact form: EMAIL_ACCESS_KEY is not set (see App/.env).");
      setStatus("error");
      return;
    }

    // FormData (multipart) + Accept only: a CORS "simple request" without a preflight,
    // which Web3Forms rejects for JSON bodies.
    const body = new FormData();
    body.append("access_key", WEB3FORMS_ACCESS_KEY);
    body.append("subject", t("subject", { name: values.name }));
    body.append("from_name", t("fromName"));
    body.append("name", values.name);
    body.append("email", values.email);
    if (values.phone) body.append("phone", values.phone);
    body.append("message", values.message);

    setStatus("submitting");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body,
        signal: controller.signal,
      });
      const json: unknown = await res.json().catch(() => null);
      const success =
        res.ok && typeof json === "object" && json !== null && (json as { success?: unknown }).success === true;
      if (!success) throw new Error(`Web3Forms responded with ${res.status}`);
      setSentName(values.name);
      setStatus("success");
    } catch (err) {
      console.error("Contact form: submission failed", err);
      setStatus("error");
    } finally {
      clearTimeout(timer);
    }
  }

  function reset() {
    focusNameOnMount.current = true;
    setErrors({});
    setStatus("idle");
  }

  // Same props on server and client (no hydration mismatch); reduced motion only zeroes the duration.
  const motionProps = {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -8 },
    transition: reduce ? { duration: 0 } : { duration: 0.35, ease: EASE },
  };

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status === "success" ? (
        <motion.div key="success" role="status" className="flex flex-col items-start gap-4 py-4" {...motionProps}>
          <CheckCircle2 aria-hidden className="size-9 text-accent" />
          <h3 ref={focusOnMount} tabIndex={-1} className="text-[1.5rem] font-medium tracking-[-0.02em] text-ink">
            {t("successTitle", { name: sentName })}
          </h3>
          <p className="text-base leading-relaxed text-muted">{t("successText")}</p>
          <Button variant="outline" onClick={reset} className="mt-2 min-h-11">
            {t("again")}
          </Button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          noValidate
          onSubmit={handleSubmit}
          onInput={clearError}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2"
          {...motionProps}
        >
          <FieldShell id={id("name")} label={t("name")} error={errorText("name")} className="sm:col-span-2">
            <input
              ref={nameRef}
              type="text"
              autoComplete="name"
              required
              maxLength={CONTACT_LIMITS.name.max}
              className={cn(inputCls, "min-h-11")}
              {...fieldProps("name")}
            />
          </FieldShell>
          <FieldShell id={id("email")} label={t("email")} error={errorText("email")}>
            <input
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              maxLength={CONTACT_LIMITS.email.max}
              className={cn(inputCls, "min-h-11")}
              {...fieldProps("email")}
            />
          </FieldShell>
          <FieldShell id={id("phone")} label={t("phone")} hint={t("optional")} error={errorText("phone")}>
            <input
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              maxLength={CONTACT_LIMITS.phone.max}
              className={cn(inputCls, "min-h-11")}
              {...fieldProps("phone")}
            />
          </FieldShell>
          <FieldShell id={id("message")} label={t("message")} error={errorText("message")} className="sm:col-span-2">
            <textarea
              rows={6}
              required
              maxLength={CONTACT_LIMITS.message.max}
              className={cn(inputCls, "min-h-36 resize-y py-2.5 leading-relaxed")}
              {...fieldProps("message")}
            />
          </FieldShell>

          {/* Honeypot (Web3Forms convention): invisible to people, filled in by bots. */}
          <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

          <div className="flex flex-col gap-4 sm:col-span-2">
            {status === "error" && (
              <div
                role="alert"
                className="flex gap-2.5 rounded-md border border-danger/30 bg-white p-3 text-[15px] leading-relaxed text-ink-soft"
              >
                <AlertCircle aria-hidden className="mt-1 size-4 shrink-0 text-danger" />
                <p>
                  {t.rich("errorText", {
                    email: profile.email,
                    mail: (chunks) => (
                      <a href={`mailto:${profile.email}`} className="wrap-break-word text-accent underline underline-offset-4">
                        {chunks}
                      </a>
                    ),
                  })}
                </p>
              </div>
            )}
            <Button
              type="submit"
              disabled={status === "submitting"}
              aria-busy={status === "submitting" || undefined}
              className="group min-h-11 w-full sm:w-fit"
            >
              {status === "submitting" ? (
                <>
                  <Loader2 aria-hidden className="size-4 motion-safe:animate-spin" />
                  {t("submitting")}
                </>
              ) : (
                <>
                  {t("submit")}
                  <ChevronRight
                    aria-hidden
                    className="size-3.5 opacity-70 transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </>
              )}
            </Button>
            <p className="text-[13px] leading-relaxed text-muted">{t("privacy")}</p>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

function FieldShell({
  id,
  label,
  hint,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-[15px] font-medium text-ink-soft">
        {label}
        {hint && <span className="font-normal text-muted"> {hint}</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="flex items-start gap-1.5 text-[14px] leading-snug text-danger">
          <AlertCircle aria-hidden className="mt-0.75 size-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}
