/**
 * Hajduk Lions AAU — editable site config
 *
 * Darko: change dates, gym, fee, email, socials, and the optional
 * registration webhook here. Save the file and redeploy (or refresh locally).
 *
 * Keep this file free of any other organization names, logos, or contacts.
 */

export const siteConfig = {
  name: "Hajduk Lions AAU",
  shortName: "HAJDUK LIONS",
  legalName: "Hajduk Lions LLC",
  tagline: "Boys U14 & U17 Travel Basketball • Lynchburg, VA",
  location: "Lynchburg, VA",
  coachName: "Coach Sedlar",
  staffLabel: "Coach Sedlar & Staff",

  /**
   * Public Zoho aliases. Keep billing@ and darko@ off marketing pages.
   * contactEmail stays as the general inbox for footer, FAQ, and main contact.
   */
  emails: {
    general: "info@hajduklions.com",
    tryouts: "tryouts@hajduklions.com",
    sponsors: "sponsors@hajduklions.com",
    tournaments: "tournaments@hajduklions.com",
    coach: "coach@hajduklions.com",
  },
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

  parentHandbook: {
    href: "/Hajduk-Lions-Parent-Handbook.pdf",
    label: "Download Parent Handbook (PDF)",
  },

  /**
   * Stripe payment links. Leave empty for test/placeholder mode.
   * Empty URLs never collect live charges and never send families to a 404.
   */
  tryoutPaymentUrl: "",
  tuitionPaymentUrl: "",
  payments: {
    heading: "Online Payments (Stripe — Test / Pre-Launch Mode)",
    placeholderNote:
      "Online Stripe checkout is in test/placeholder mode — no live charges are collected yet. Live payment links activate once registration opens.",
    tryoutLabel: "Pay $10 Tryout Fee",
    tuitionLabel: "Pay $800 Spring 2027 Season Tuition",
  },

  philosophy: {
    eyebrow: "OUR PHILOSOPHY",
    heading: "Skill-First Development",
    summary:
      "Hajduk Lions builds complete basketball players through purposeful skill work first. High-level competition and exposure are the natural result of that work, not a substitute for it.",
    method:
      "Our training method is the Eastern European development approach, with daily emphasis on footwork, ballhandling, shooting mechanics, basketball IQ, and decision-making under pressure.",
    skills: [
      "Footwork",
      "Ballhandling",
      "Shooting mechanics",
      "Basketball IQ",
      "Decision-making under pressure",
    ],
    credit:
      "Program Director Coach Darko Sedlar brings an Eastern European basketball background and a proven track record developing players and sending multiple athletes on to play college basketball.",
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
    tentativeNote: "Dates and events are tentative and subject to change.",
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
    heading: "Tentative Tournament Schedule",
    audience: "U14 & U17 Boys",
    tentativeNote: "Dates and events are tentative and subject to change.",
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
      "Hajduk Lions AAU is a boys travel basketball program in Lynchburg, VA. Program Director Darko Sedlar leads a four-coach staff focused on U14 and U17 player development and regional competition.",
    staff: [
      {
        name: "Darko Sedlar",
        role: "Program Director",
        summary:
          "Program Director of Hajduk Lions AAU. Coach Sedlar brings nearly two decades of coaching, a playing path from Croatia’s U-16 national stage through Columbia High School and LeMoyne College, and an Albany foundation that included the Colonie Youth Development Program and a 7-team AAU program that mentored more than 120 athletes. He later built championship culture at Virginia Episcopal School, including a girls’ varsity state title, and developed college-level players.",
        bio: [
          "Program Director · Hajduk Lions AAU",
          "Darko Sedlar leads Hajduk Lions AAU with nearly two decades of coaching and a player-development standard built for travel basketball. He launched the Hajduk Basketball Academy to keep youth skill work at the center of the program, and he brings that same focus to Hajduk Lions.",
          "His playing path started in Croatia, where he competed on the U-16 national stage. Arriving in the U.S. as an exchange student in 2000, he played at Columbia High School in Albany, leading in scoring, three-point percentage, and efficiency and earning All-Area First Team honors. He then played at LeMoyne College.",
          "In Albany he built a youth foundation as Program Director of the Colonie Youth Development Program, Head JV Coach, and Assistant Varsity Coach, and he founded a 7-team AAU program that mentored more than 120 athletes.",
          "At Virginia Episcopal School he coached the Girls’ Varsity for three seasons. In his first year he led them to the school’s first-ever state championship, and his teams remained in the top eight statewide in subsequent years. He was named VISAA Division III Coach of the Year and News & Advance Coach of the Year (2014). During that tenure, Bre Jefferson became VES’s first female Division I commit (South Carolina Upstate).",
          "As head coach of the VES boys’ varsity, Sedlar developed college-level players and built a culture of toughness, IQ, and accountability. His first season produced 21 wins—tied for the highest total in school history—and a ninth consecutive Final Four. Later groups produced school scoring and assist records, Division I prospects, and college placements that included Oral Roberts, Monmouth, Hobart, and Oklahoma Baptist. Players under his mentorship earned All-Conference and All-State honors, and Gordon Wyatt emerged as Virginia’s leading three-point shooter.",
          "That AAU foundation, college-placement record, and championship culture are what he brings to Hajduk Lions AAU: preparing players to compete, develop, and carry integrity, grit, service, and excellence into every arena.",
        ],
      },
      {
        name: "Jaelin Llewellyn",
        role: "Assistant Director / Player Development",
        summary:
          "Assistant Director / Player Development for Hajduk Lions AAU. Jaelin Llewellyn broke the VES scoring record, reached back-to-back State Final Fours, and earned BRAC Player of the Year and two First Team All-State selections before scoring more than 1,000 points at Princeton, earning First Team All-Ivy League honors, competing in the Big Ten at Michigan, and playing professionally in Europe.",
        bio: [
          "Assistant Director / Player Development · Hajduk Lions AAU",
          "Jaelin Llewellyn brings high-level guard play, basketball IQ, and college and professional experience directly into Hajduk Lions player development.",
          "A 2018 Virginia Episcopal School graduate and former standout under Coach Sedlar, Jaelin made an immediate impact in two years at VES—breaking the school scoring record, leading the team to back-to-back State Final Four appearances, and earning Blue Ridge Athletic Conference Player of the Year honors. He was selected First Team All-State in both seasons and finished his senior year ranked among the top 50 players in the country.",
          "At Princeton University he became one of the most dynamic guards in the Ivy League. He was the first Princeton freshman since 2007 to lead the team in assists and went on to record back-to-back 400+ point seasons. During his senior campaign, he averaged 15.7 points, 4.1 rebounds, and 2.5 assists per game while earning First Team All-Ivy League honors. Over his Princeton career, he scored more than 1,000 points and built a reputation as a cerebral, high-efficiency playmaker.",
          "After Princeton, Jaelin transferred to the University of Michigan, where he competed in the Big Ten and brought veteran leadership to one of the most competitive programs in college basketball. His time in Ann Arbor was impacted by injury, but his professionalism and work ethic earned respect from coaches and teammates alike.",
          "Following his collegiate career, Jaelin played professionally in Europe before injuries shortened his time on the court. He now brings Ivy League, Big Ten, and overseas experience to Hajduk Lions AAU players.",
        ],
      },
      {
        name: "Dexter Harris",
        role: "U14 Head Coach",
        /** Replace with the published coach bio before launch. */
        bio: "Bio coming soon.",
      },
      {
        name: "Davis Darnell",
        role: "U17 Head Coach",
        /** Replace with the published coach bio before launch. */
        bio: "Bio coming soon.",
      },
    ],
  },

  refundPolicy: {
    href: "/refund-policy",
    navLabel: "Refund Policy",
  },

  privacyPolicy: {
    href: "/privacy-policy",
    navLabel: "Privacy Policy",
  },

  faq: {
    href: "/faq",
    navLabel: "FAQ",
    headline: "PARENT FAQ",
    intro:
      "Review these common questions before tryouts. If you have anything else, email Coach Sedlar and staff and we will help.",
    tuition: {
      heading: "What's Included in the $800 Season Tuition?",
      included: [
        "Program registration",
        "Experienced coaching staff",
        "Twice-weekly practice gym time (Mon & Wed 7:00–8:30 PM)",
        "Tournament entry fees (5 Big Shots Spring/Summer events plus the Lynchburg Spring Classic)",
        "Club insurance",
        "One game jersey",
      ],
      separate: [
        "Individual AAU player membership card (~$22 directly through AAU)",
        "Any additional uniform pieces or optional gear beyond the included jersey",
        "Personal travel expenses (transportation, hotels, meals, and tournament spectator gate fees)",
      ],
    },
    items: [
      {
        question: "What does the $10 tryout fee cover?",
        answer:
          "The $10 tryout fee covers player evaluation at both the Primary Tryout (Sunday, February 28, 2027) and the Makeup Tryout (Sunday, March 7, 2027) at Philip L. Van Every Athletic Center, plus gym logistics and staff evaluation. Hajduk Lions is an independent youth basketball club; the athletic center is listed as a gym venue only.",
      },
      {
        question: "What should my player expect and bring to tryouts?",
        answer:
          "Arrive 15 minutes early for check-in. Bring basketball shoes, athletic shorts and a t-shirt, a labeled water bottle, and a basketball if you have one. Players are evaluated on effort, fundamentals, basketball IQ, coachability, and team play.",
      },
      {
        question: "When and how are roster offers sent after tryouts?",
        answer:
          "Roster offers go out by email within 48 hours of tryouts. Families have 48 hours to confirm their roster spot and complete next steps so we can finalize team rosters and uniform orders promptly.",
      },
      {
        question: "How do the U14 and U17 age/grade divisions work?",
        answer:
          "Spring 2027 features two boys travel teams: U14 (middle school / 8th grade and under) and U17 (high school / 11th grade and under), following standard AAU/Big Shots age and grade eligibility rules.",
      },
      {
        question: "What is the practice and tournament commitment?",
        answer:
          "Both teams practice together Mondays and Wednesdays from 7:00–8:30 PM in Lynchburg, with weekend tournament play across our Tentative Tournament Schedule: 5 Big Shots events in Virginia and North Carolina plus the March 20–21 Lynchburg Spring Classic. Tournament dates and events are tentative and subject to change. Multi-sport athletes are welcome — just communicate conflicts with your coach early.",
      },
      {
        question: "What is your playing time philosophy?",
        answer:
          "Hajduk Lions is a competitive travel program focused on both player development and competing at a high level. Playing time is earned through practice attendance, effort, attitude, defense, and game-situation fit. Every player is coached and developed, though game minutes are not guaranteed to be equal.",
      },
      {
        question: "How do coaches and parents communicate?",
        answer:
          "Team schedules, gym updates, and tournament brackets go out through our team communication channel and email. We follow a respectful 24-hour rule after games before discussing playing time or game decisions, and we encourage players to communicate directly with coaches first.",
      },
      {
        question: "What is the cancellation and refund policy?",
        answer:
          "The $10 tryout fee is non-refundable. Once a roster spot is accepted and season tuition is paid, refunds are generally not available after tournament entries and uniforms are committed. Documented season-ending medical injuries are reviewed case by case.",
      },
      {
        question: "What is the weather policy for practices and tournaments?",
        answer:
          "Practice cancellations due to severe weather or gym closures are sent out by 4:00 PM on practice days. Weekend tournaments follow the host event's official weather schedule.",
      },
      {
        question: "Are scholarships or financial assistance available?",
        answer:
          "Yes — scholarships are available; ask us. After a player is offered a roster spot, families can reach out privately to our staff and we will share a confidential, simple post-roster scholarship request form. No tax returns or Social Security numbers are required.",
      },
    ],
  },

  sponsorships: {
    href: "/sponsorships",
    navLabel: "Sponsorships",
    headline: "Partner With Hajduk Lions AAU",
    pitch:
      "Local Lynchburg and Central Virginia businesses can put their name in front of high-visibility family foot traffic at the 32-team, 3-court Lynchburg Spring Classic (March 20–21, 2027), then carry that brand across 6 Spring 2027 tournaments — the Lynchburg Spring Classic plus 5 Big Shots events in Virginia and North Carolina — worn by our U14 and U17 travel rosters and featured on hajduklions.com and social media.",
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
          "Business logo printed on Spring 2027 U14 and U17 team warm-up/shooting shirts worn across all 6 tournaments (Lynchburg Spring Classic + 5 Big Shots VA/NC events), homepage logo placement on hajduklions.com, 4 social media features.",
      },
      {
        name: "Jersey Patch Sponsor",
        price: "$2,000",
        details:
          "Business logo patch on Spring 2027 U14 and U17 game jerseys worn in every game across all 6 tournaments plus game photos and recaps, homepage logo placement on hajduklions.com, 4 social media features.",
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
      "Hajduk Lions LLC is a for-profit Virginia LLC. Sponsorship packages are structured as business advertising and marketing sponsorships (not charitable donations). Businesses should consult their CPA regarding deductibility under IRC Section 162.",
    sponsorALion: {
      href: "/sponsorships#sponsor-a-lion",
      headline: "Sponsor a Lion",
      subtitle:
        "Player Access & Scholarship Support for Student-Athletes in Need",
      inquirySubject: "Sponsor a Lion — Player Scholarship Inquiry",
      intro:
        "Families, community members, and local businesses can directly underwrite AAU participation for deserving Lynchburg-area student-athletes who have the talent and work ethic to compete with Hajduk Lions AAU but need financial assistance.",
      allocation:
        "Scholarship funds are allocated objectively based on financial need strictly for Hajduk Lions AAU participation. Sponsors may choose public recognition or anonymous giving.",
      tiers: [
        {
          name: "Full Season Player Sponsor",
          price: "$800",
          details:
            "Covers 100% of one student-athlete's 2027 AAU season tuition and uniform.",
        },
        {
          name: "Half Season Player Sponsor",
          price: "$400",
          details:
            "Covers 50% of one student-athlete's 2027 AAU season tuition.",
        },
        {
          name: "Gear & Travel Supporter",
          price: "$250",
          details:
            "Helps offset uniform, tournament entry, and team travel costs.",
        },
      ],
      legal:
        "Hajduk Lions LLC is a standalone Virginia for-profit LLC (not a 501(c)(3) nonprofit), so Sponsor a Lion contributions are direct program sponsorships and are not tax-deductible charitable donations. Business sponsors seeking marketing or advertising recognition should consult their tax advisor. Sponsor a Lion tuition assistance applies strictly to Hajduk Lions AAU and has zero connection to any school admissions, recruiting, or varsity athletics.",
      homepage: {
        eyebrow: "SPONSOR A LION",
        heading: "Support a student-athlete in need",
        body: "Sponsor a Lion is a player scholarship. Families, community members, and local businesses can underwrite Hajduk Lions AAU participation for a Lynchburg-area student-athlete who needs financial assistance.",
        cta: "See Sponsor a Lion",
      },
    },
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
  { href: "/faq", label: "FAQ" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
] as const;

export function registrationHref(): string {
  return siteConfig.externalRegistrationUrl || "/register";
}

export function mailtoHref(email: string, subject?: string): string {
  if (!subject) {
    return `mailto:${email}`;
  }
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}
