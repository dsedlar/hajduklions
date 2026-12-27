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
  legalName: "Hajduk Lions LLC",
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
      "Hajduk Lions Spring AAU is a boys travel basketball program in Lynchburg, VA, run by experienced coaches with proven results and a focus on U14 and U17 player development and regional competition.",
    director: {
      name: "Darko Sedlar",
      role: "Program Director",
      summary:
        "Coach Sedlar brings nearly two decades of coaching mastery to Virginia Episcopal School, where he is Head Coach of the Varsity Boys Basketball program. He previously led VES Girls’ Varsity to the school’s first-ever state championship and was named VISAA Division III Coach of the Year. His path came full circle from Croatia to the U.S., and he later launched the Hajduk Basketball Academy, focusing on youth skill development.",
      bio: [
        "Head Coach, Varsity Boys Basketball · Virginia Episcopal School",
        "Coach Sedlar brings nearly two decades of coaching mastery and resolute commitment to Virginia Episcopal School. As he begins his thirteenth year at VES and his eighth as the Head Coach of the Varsity Boys Basketball program, guiding the full spectrum of the boys’ teams with vision, consistency, and high standards.",
        "In the 2024–25 season, Sedlar’s squad again demonstrated growth, discipline, and competitiveness. Building on lessons from prior years, his team posted an improved record, challenged deeper into postseason play, and saw multiple players earn All-Conference, All-State, and college offers. Sedlar’s focus on culture, player development, and toughness paid dividends in key late-season wins and a strong bracket showing.",
        "During the 2023–24 season, under his leadership, the Bishops navigated a rigorous schedule, leaned on underclassmen, and continued to refine identity and execution. The team’s performance reflected disciplined defense, unselfish play, and a stretch of midseason consistency that positioned them well going into the conference tournament. The season was notable for player breakouts, tighter margins in close games, and sustained improvement in team cohesion.",
        "In 2022–23, Coach Sedlar guided what was arguably the youngest roster in school history—carrying only one senior (Efe Sekeroglu ’23)—through adversity in injuries and illness. Despite those challenges, the team finished 9–25 overall, placed sixth in the BRAC, and earned a 12th state ranking in VISAA Division II. Sekeroglu secured a full athletic scholarship to Oklahoma Baptist University (a top–25 D2 school), and Gordon Wyatt ’24 emerged under Sedlar’s mentorship as Virginia’s leading three-point shooter—a program mark that VES maintained for a fifth straight year.",
        "In 2021–22, VES embraced one of the toughest schedules in its history (facing Combine, Oak Hill, Winston-Salem Christian, Moravian Prep, among others), and competed in elite tournaments such as the John Wall Invitational, Chance Herman, and Kiski. The team finished 16–18 overall, 4th in BRAC, and 5th in the state (VISAA D2). That season saw Walker Andrews ’22 set the all-time scoring record (1,191 points) and Piercen Young ’22 set the school assist record (281). The team narrowly missed the postseason Final Four, but multiple players (Andrews, Young, Brody) went on to continue playing at the collegiate level.",
        "In the 2020–21 pandemic-shortened season, Sedlar’s squad compiled a 5–4 record across nine games, while breaking multiple scoring records. They posted 112 points vs. Hargrave, 132 vs. Woodberry Forest, and 118 vs. Kiski, averaging 98.6 points per game—the highest PPG average nationally that year. With no seniors, the team still produced Division I prospects in Justyn Fernandez (30+ offers) and Walker Andrews (2 offers).",
        "In 2019–20, despite battling injuries, the Bishops surged into the top 10 in VISAA Division II. They fell in the quarters to Steward, but Robby Matos ’23 became the first freshman in BRAC history to earn all-conference honors, and Ismael Plet ’20 was named all-conference and all-state. Following graduation, Plet (Oral Roberts), Klemen Vuga (Monmouth), and Timur Piskner (Hobart) continued their collegiate careers.",
        "When Sedlar first became Head Coach for VES Boys in 2018–19, the team won 21 games—tied for the highest total in school history—finished runner-up in the VIC, and extended the school’s streak to a ninth consecutive Final Four in VISAA Division II. Bryce Waterman ’19 was named VIC Player of the Year and first-team all-state. Teammates Ismael Plet and Michael Caprise also earned honors and went on to play college basketball.",
        "Before leading the boys’ program, Sedlar coached the Girls’ Varsity for three seasons. In his first year, he led them to the school’s first-ever state championship, and his teams remained in the top eight statewide in subsequent years. He was honored as VISAA Division III Coach of the Year and News & Advance Coach of the Year (2014). During that tenure, Bre Jefferson became VES’s first female Division I commit (South Carolina Upstate).",
        "Prior to VES, Sedlar built a foundation in Albany, NY: as Program Director of the Colonie Youth Development Program, Head JV Coach, Assistant Varsity Coach, and founder of a 7-team AAU program (mentoring over 120 athletes). More recently, he launched the Hajduk Basketball Academy, focusing on youth skill development.",
        "Sedlar’s own path came full circle from Croatia to the U.S. Arriving as an exchange student in 2000, he played at Columbia High School (Albany), leading in scoring, three-point percentage, and efficiency, earning All-Area First Team honors. He then played at LeMoyne College. From Croatia, he also competed on the U-16 national stage. His older brother currently leads a professional club in Zagreb.",
        "Beyond coaching, Sedlar contributes to VES as Director of Academic Technology and Chair of the Computer Science Department.",
        "Coach Sedlar’s story is one of resilience, vision, and continuous refinement. He builds not just teams, but culture—preparing young men to compete at the highest level, thrive academically, and carry the values of integrity, grit, service, and excellence into every arena.",
      ],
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
        role: "Assistant Coach",
        summary:
          "Jaelin Llewellyn, a 2018 graduate of Virginia Episcopal School, returns to his alma mater as Assistant Coach while also teaching History. At Princeton University he scored more than 1,000 points and earned First Team All-Ivy League honors, then competed at the University of Michigan in the Big Ten. Following his collegiate career, he played professionally in Europe.",
        bio: [
          "Assistant Coach, Varsity Boys Basketball · Virginia Episcopal School",
          "Jaelin Llewellyn, a 2018 graduate of Virginia Episcopal School, returns to his alma mater to begin his first season on the Bishops’ coaching staff while also teaching History. A former standout player under Coach Sedlar, Jaelin made an immediate impact during his two years at VES—breaking the school scoring record, leading the team to back-to-back State Final Four appearances, and earning Blue Ridge Athletic Conference Player of the Year honors. He was selected First Team All-State in both seasons and finished his senior year ranked among the top 50 players in the country.",
          "Following his decorated high school career, Jaelin continued his basketball journey at Princeton University, where he became one of the most dynamic guards in the Ivy League. He was the first Princeton freshman since 2007 to lead the team in assists and went on to record back-to-back 400+ point seasons. During his senior campaign, he averaged 15.7 points, 4.1 rebounds, and 2.5 assists per game while earning First Team All-Ivy League honors. Over his Princeton career, he scored more than 1,000 points and solidified his reputation as a cerebral, high-efficiency playmaker.",
          "After graduating from Princeton, Jaelin transferred to the University of Michigan, where he competed in the Big Ten and brought veteran leadership to one of the most competitive programs in college basketball. His time in Ann Arbor was impacted by injury, but his professionalism and work ethic earned respect from coaches and teammates alike.",
          "Following his collegiate career, Jaelin played professionally in Europe before injuries ultimately shortened his time on the court. Now back at VES, he brings his experience from both the Ivy League and the Big Ten—as well as his perspective from professional basketball overseas—to the Bishops’ program. His journey from standout student-athlete to college and professional player reflects the values of integrity, grit, service, and excellence that define VES Basketball. Jaelin’s return to the classroom and the sidelines marks a full-circle moment for one of the most accomplished players in school history.",
        ],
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
    headline: "Partner With Hajduk Lions Spring AAU",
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
