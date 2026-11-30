/** Contact form: Web3Forms endpoint, field limits and validation (shared, not a client module). */

export const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

/** Public by design (Web3Forms keys are meant for client-side use). `EMAIL_ACCESS_KEY` in `App/.env`, inlined via `next.config.ts`. */
export const WEB3FORMS_ACCESS_KEY = process.env.EMAIL_ACCESS_KEY ?? "";

export const CONTACT_FIELDS = ["name", "email", "phone", "message"] as const;
export type ContactField = (typeof CONTACT_FIELDS)[number];
export type ContactValues = Record<ContactField, string>;

export const CONTACT_LIMITS = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  phone: { max: 20 },
  message: { min: 10, max: 5000 },
} as const;

export type ContactErrorKey =
  | "nameRequired"
  | "nameShort"
  | "emailRequired"
  | "emailInvalid"
  | "phoneInvalid"
  | "messageRequired"
  | "messageShort";

export type ContactErrors = Partial<Record<ContactField, ContactErrorKey>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[\d\s()/-]{6,20}$/;

/** Validate trimmed values. Returns an error key per invalid field (empty object = valid). */
export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  const { name, email, phone, message } = values;

  if (!name) errors.name = "nameRequired";
  else if (name.length < CONTACT_LIMITS.name.min) errors.name = "nameShort";

  if (!email) errors.email = "emailRequired";
  else if (email.length > CONTACT_LIMITS.email.max || !EMAIL_RE.test(email)) errors.email = "emailInvalid";

  if (phone && !PHONE_RE.test(phone)) errors.phone = "phoneInvalid";

  if (!message) errors.message = "messageRequired";
  else if (message.length < CONTACT_LIMITS.message.min) errors.message = "messageShort";

  return errors;
}
