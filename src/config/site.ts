/**
 * Hajduk Lions Spring AAU — editable site config
 *
 * Darko: change dates, gym, fee, email, socials, and the optional
 * registration webhook here. Save the file and redeploy (or refresh locally).
 *
 * Keep this file free of any other organization names, logos, or contacts.
 */

export const siteConfig = {
  name: "Hajduk Lions Spring AAU",
  shortName: "HAJDUK LIONS",
  legalName: "Hajduk Lions Spring AAU LLC",
  tagline: "Boys U14 & U17 Travel Basketball • Lynchburg, VA",
  location: "Lynchburg, VA",
  coachName: "Coach Sedlar",
  staffLabel: "Coach Sedlar & Staff",

  /** Placeholder inbox — replace with the live Hajduk Lions address. */
  contactEmail: "info@hajduklions.com",

  /** Placeholder gym — replace when the Spring 2027 floor is confirmed. */
  gymLocation: "Lynchburg, VA — gym details sent after registration",

  /** Placeholder fee — replace with the published Spring 2027 amount. */
  fee: "Spring 2027 roster fee announced with tryout confirmation",

  social: {
    instagram: "",
    facebook: "",
    x: "",
  },

  /**
   * Optional public registration URL (Google Form, league portal, etc.).
   * Leave empty to use the on-site /register form.
   */
  externalRegistrationUrl: "",

  /**
   * Optional webhook fallback if REGISTRATION_WEBHOOK_URL is not set in Vercel.
   * Prefer the environment variable so the URL stays out of git.
   */
  registrationWebhookUrl: "",

  copyrightYear: 2027,
  seasonLabel: "Spring 2027",
  rosterSize: "10–12 players per roster",

  tryouts: {
    u14: {
      team: "U14 Boys",
      label: "U14 Target",
      date: "Sunday, March 7, 2027",
      time: "TBD",
      note: "Clock time, gym, and check-in window will be confirmed after registration.",
    },
    u17: {
      team: "U17 Boys",
      label: "U17 Target",
      date: "Sunday, March 14, 2027",
      time: "TBD",
      note: "Clock time, gym, and check-in window will be confirmed after registration.",
    },
  },

  practices: {
    window: "March–May 2027",
    detail:
      "Weekly practices in Lynchburg after rosters are set. Exact nights and gym posted with team assignments.",
  },

  tournaments: {
    window: "Spring 2027",
    detail:
      "4–5 competitive weekends of regional tournaments and shootouts. Travel is primarily day-trip and regional.",
  },

  graduationYears: [2028, 2029, 2030, 2031, 2032] as const,

  ageGroups: ["U14 Boys", "U17 Boys"] as const,

  positions: [
    { value: "PG", label: "PG — Point Guard" },
    { value: "SG", label: "SG — Shooting Guard" },
    { value: "SF", label: "SF — Small Forward" },
    { value: "PF", label: "PF — Power Forward" },
    { value: "C", label: "C — Center" },
  ] as const,
} as const;

export type AgeGroup = (typeof siteConfig.ageGroups)[number];
export type Position = (typeof siteConfig.positions)[number]["value"];
export type GraduationYear = (typeof siteConfig.graduationYears)[number];

export const navLinks = [
  { href: "/#teams", label: "Teams" },
  { href: "/#schedule", label: "Schedule" },
  { href: "/#tryouts", label: "Tryouts" },
  { href: "/#contact", label: "Contact" },
] as const;

export function registrationHref(): string {
  return siteConfig.externalRegistrationUrl || "/register";
}
