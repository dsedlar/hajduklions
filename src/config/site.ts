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

  sponsorships: {
    href: "/sponsorships",
    navLabel: "Sponsorships",
    headline: "Partner With Hajduk Lions Spring AAU",
    pitch:
      "Local Lynchburg and Central Virginia businesses can put their name in front of high-visibility family foot traffic at the 32-team, 3-court Lynchburg Spring Classic (March 20–21, 2027), then carry that brand across 7 Spring 2027 tournaments — the Lynchburg Spring Classic plus 6 Big Shots events in Virginia and North Carolina — worn by our U14 and U17 travel rosters and featured on hajduklions.com and social media.",
    tiers: [
      {
        name: "Banner Sponsor",
        price: "$500",
        details:
          "Full-weekend gym banner at the Lynchburg Spring Classic (Mar 20–21, 2027), business logo and link on hajduklions.com, 1 social media sponsor feature.",
      },
      {
        name: "Court Sponsor",
        price: "$1,000",
        details:
          "Exclusive court naming and signage on 1 of 3 courts all weekend at the Lynchburg Spring Classic, logo on tournament brackets/schedules, logo and link on hajduklions.com, 3 social media features.",
      },
      {
        name: "Warm-Up & Shooting Shirt Sponsor",
        price: "$1,500",
        details:
          "Business logo printed on Spring 2027 U14 and U17 team warm-up/shooting shirts worn across all 7 tournaments (Lynchburg Spring Classic + 6 Big Shots VA/NC events), homepage logo placement on hajduklions.com, 4 social media features.",
      },
      {
        name: "Jersey Patch Sponsor",
        price: "$2,000",
        details:
          "Business logo patch on Spring 2027 U14 and U17 game jerseys worn in every game across all 7 tournaments plus game photos and recaps, homepage logo placement on hajduklions.com, 4 social media features.",
      },
      {
        name: "Tournament Title Sponsor — Lynchburg Spring Classic",
        price: "$2,500",
        details:
          'Headline naming rights ("Lynchburg Spring Classic presented by [Business Name]") on the event page, gym banners, brackets, check-in signage, and announcements on Mar 20–21, 2027, plus warm-up shirt logo, prominent homepage placement on hajduklions.com, and season-long social media recognition.',
      },
    ],
    addOns: [
      {
        name: "Team Backpack / Bag Tag Sponsor",
        price: "$750",
        details:
          "Custom sponsor logo on U14 and U17 team backpacks or luggage/bag tags carried into every gym all season.",
      },
      {
        name: "Headband / Wristband or Water Bottle Sponsor",
        price: "$400",
        details:
          "Sponsor branding on team court-side water bottles or player headbands/wristbands worn throughout Spring 2027.",
      },
    ],
    disclosure:
      "Hajduk Lions Spring AAU LLC is a for-profit Virginia LLC. Sponsorship packages are structured as business advertising and marketing sponsorships (not charitable donations). Businesses should consult their CPA regarding deductibility under IRC Section 162.",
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
  { href: "/sponsorships", label: "Sponsorships" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
] as const;

export function registrationHref(): string {
  return siteConfig.externalRegistrationUrl || "/register";
}
