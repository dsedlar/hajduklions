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

  gym: {
    name: "Philip L. Van Every Athletic Center",
    address: "400 VES Road, Lynchburg, VA 24503",
    footnote:
      "Hajduk Lions is an independent youth basketball club; Philip L. Van Every Athletic Center is listed as a gym venue only.",
  },

  seasonTuition: {
    amount: "$800",
    label: "Spring 2027 season tuition",
    scholarshipNote: "Scholarships available — ask us",
  },

  tryoutFee: {
    amount: "$10 per player",
    note: "Payable at check-in or via payment link once confirmed.",
  },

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
    sessions: [
      { group: "U14", time: "2:00 – 3:30 PM" },
      { group: "U17", time: "4:00 – 5:30 PM" },
    ],
    primary: {
      label: "Primary Tryouts (U14 & U17)",
      date: "Sunday, February 28, 2027",
    },
    makeup: {
      label: "Makeup Tryouts",
      audience: "VHSL playoff players & conflicts",
      date: "Sunday, March 7, 2027",
    },
  },

  practices: {
    label: "Practices (U14 & U17)",
    days: "Mondays & Wednesdays",
    time: "7:00 – 8:30 PM",
    window: "March–May 2027",
    note: "Subject to final gym confirmation.",
  },

  lynchburgSpringClassic: {
    name: "Lynchburg Spring Classic",
    navLabel: "Lynchburg Spring Classic",
    href: "/lynchburg-spring-classic",
    dates: "Saturday–Sunday, March 20–21, 2027",
    venueStatus: "Pending Venue Confirmation",
    format: {
      teamCap: "32-team cap",
      divisionsLabel: "4 divisions (Boys 12U–17U)",
      courts: "3 full-size courts",
      guarantee:
        "3-game guarantee (pool play Saturday, championship brackets Sunday)",
      extras: "Certified officials, athletic trainer on-site",
    },
    divisions: ["12U", "13U", "14U", "15U", "16U", "17U"] as const,
    entryFee: {
      standard: "$275 standard",
      discounted:
        "$250 early-bird or multi-team (2+ teams from the same club)",
      ageBased:
        "Optional age-based pricing: $250 for 14U & under / $300 for 15U–17U, $25 off multi-team",
      registrationNote:
        "Registration opening soon — no payment collected online yet",
    },
    spectatorGate: {
      daily: "$15/day",
      weekend: "$20–$25 weekend pass",
    },
    registrationWebhookUrl: "",
  },

  tournaments: {
    heading: "2027 Tournament Schedule",
    audience: "U14 & U17 Boys",
    note: "Lynchburg Spring Classic team fees are listed on the event page. Big Shots dates are subject to final registration confirmation. Big Shots registration links and fees are not live yet.",
    events: [
      {
        dates: "Mar 20–21, 2027",
        days: "Sat–Sun",
        name: "Lynchburg Spring Classic",
        venue: "Hosted Event · Philip L. Van Every Athletic Center",
        location: "Lynchburg, VA",
        status: "Pending Venue Confirmation",
        href: "/lynchburg-spring-classic",
      },
      {
        dates: "Mar 26–27, 2027",
        days: "Fri–Sat",
        name: "Big Shots Richmond Showtime",
        venue: "Henrico Sports & Event Center",
        location: "Richmond, VA",
      },
      {
        dates: "Apr 10–11, 2027",
        days: "",
        name: "Big Shots Carolina Rise Tip-Off",
        venue: "Rise Indoor Sports",
        location: "Bermuda Run, NC (Winston-Salem area)",
      },
      {
        dates: "Apr 24–25, 2027",
        days: "",
        name: "Big Shots Richmond Jam",
        venue: "Henrico Sports & Event Center",
        location: "Richmond, VA",
      },
      {
        dates: "May 1–2, 2027",
        days: "",
        name: "Big Shots Richmond Rumble",
        venue: "Henrico Sports & Event Center",
        location: "Richmond, VA",
      },
      {
        dates: "May 15–16, 2027",
        days: "",
        name: "Big Shots Spring Live / Open (NCAA Live Period)",
        venue: "Henrico, VA or Bermuda Run, NC",
        location: "",
      },
      {
        dates: "Jul 10–11, 2027",
        days: "",
        name: "Big Shots Virginia Summer Open (Summer / Live Period Showcase)",
        venue: "Pulaski, VA",
        location: "",
      },
    ],
  },

  about: {
    heading: "About Us",
    intro:
      "Hajduk Lions Spring AAU is a family-owned boys travel basketball program in Lynchburg, VA, focused on U14 and U17 player development and regional competition.",
    director: {
      name: "Darko Sedlar",
      role: "Program Director",
      /** Replace with the published director bio before launch. */
      bio: "Bio coming soon.",
    },
    coaches: [
      {
        name: "Dexter Harris",
        role: "Coach",
        /** Replace with the published coach bio before launch. */
        bio: "Bio coming soon.",
      },
      {
        name: "Jaelin Llewellyn",
        role: "Coach",
        /** Replace with the published coach bio before launch. */
        bio: "Bio coming soon.",
      },
      {
        name: "Coach TBD",
        role: "Assistant Coach",
        /** Replace with the hired assistant coach name and bio. */
        bio: "Bio coming soon.",
      },
      {
        name: "Coach TBD",
        role: "Assistant Coach",
        /** Replace with the hired assistant coach name and bio. */
        bio: "Bio coming soon.",
      },
    ],
  },

  scholarship: {
    incomeRanges: [
      "Under $50,000",
      "$50,000–$75,000",
      "$75,000–$100,000",
      "$100,000–$150,000",
      "Over $150,000",
      "Prefer not to say",
    ] as const,
    divisions: ["U14", "U17"] as const,
    webhookUrl: "",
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
export type ClassicDivision = (typeof siteConfig.lynchburgSpringClassic.divisions)[number];
export type ScholarshipDivision = (typeof siteConfig.scholarship.divisions)[number];
export type ScholarshipIncomeRange = (typeof siteConfig.scholarship.incomeRanges)[number];

export const navLinks = [
  { href: "/#teams", label: "Teams" },
  { href: "/#schedule", label: "Schedule" },
  { href: "/#tryouts", label: "Tryouts" },
  { href: "/lynchburg-spring-classic", label: "Lynchburg Spring Classic" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
] as const;

export function registrationHref(): string {
  return siteConfig.externalRegistrationUrl || "/register";
}
