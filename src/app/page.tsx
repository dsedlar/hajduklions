import Image from "next/image";
import Link from "next/link";
import { PhilosophyBlurb } from "@/components/PhilosophyBlurb";
import { SiteShell } from "@/components/SiteShell";
import { registrationHref, siteConfig } from "@/config/site";

const teams = [
  {
    name: "U14 Boys",
    focus: "Middle School / 8th Grade Focus",
    summary:
      "High-level player development and regional day-trip competition for middle-school athletes ready to train with purpose.",
    points: [
      "Skill work, IQ, and competitive habits",
      "Regional day-trip games and shootouts",
      siteConfig.rosterSize,
    ],
  },
  {
    name: "U17 Boys",
    focus: "High School Varsity-Ready",
    summary:
      "College-style coaching and competitive regional exposure for high-school players preparing for varsity roles.",
    points: [
      "College-style teaching and accountability",
      "Competitive regional exposure",
      siteConfig.rosterSize,
    ],
  },
];

export default function Home() {
  const registerUrl = registrationHref();

  return (
    <SiteShell>
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="court-grid absolute inset-0 opacity-70" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(200,16,46,0.28),_transparent_42%)]" />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
          <div>
            <p className="mb-4 inline-flex rounded-sm border border-crimson/50 bg-crimson/15 px-3 py-1 text-xs font-bold tracking-[0.18em] text-paper">
              {siteConfig.seasonLabel.toUpperCase()} • {siteConfig.location.toUpperCase()}
            </p>
            <h1 className="font-display text-5xl leading-[0.92] tracking-wide text-paper sm:text-6xl lg:text-7xl">
              HAJDUK LIONS
              <span className="mt-2 block text-crimson">SPRING AAU</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-white/85 sm:text-xl">
              {siteConfig.tagline}
            </p>
            <p className="mt-4 max-w-xl text-base text-white/70">
              Travel basketball run by experienced coaches with proven results
              and a focus on player development, led by {siteConfig.coachName}{" "}
              and varsity coaching staff. Limited {siteConfig.rosterSize}.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={registerUrl}
                className="inline-flex items-center justify-center rounded-sm bg-crimson px-6 py-3.5 text-base font-bold tracking-wide text-paper transition hover:bg-[#a50d26]"
              >
                Register for Tryouts
              </Link>
              <Link
                href="/#teams"
                className="inline-flex items-center justify-center rounded-sm border border-white/25 px-6 py-3.5 text-base font-bold tracking-wide text-paper transition hover:border-paper"
              >
                View Teams & Schedule
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <Image
              src="/hajduk-lions-logo-transparent.png"
              alt="Hajduk Lions lion logo"
              width={420}
              height={420}
              className="h-auto w-[min(100%,320px)] bg-transparent object-contain sm:w-[380px] lg:w-[420px]"
              priority
            />
          </div>
        </div>
      </section>

      <section className="border-b border-white/10">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <PhilosophyBlurb />
        </div>
      </section>

      <section id="teams" className="scroll-mt-28 border-b border-white/10 bg-panel">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
          <p className="text-sm font-bold tracking-[0.18em] text-crimson">TEAMS</p>
          <h2 className="font-display mt-2 text-4xl tracking-wide text-paper sm:text-5xl">
            U14 & U17 BOYS
          </h2>
          <p className="mt-4 max-w-2xl text-white/75">
            Two Spring 2027 rosters, led by {siteConfig.coachName} and experienced
            varsity coaching staff. Each team is limited to {siteConfig.rosterSize}.{" "}
            {siteConfig.seasonTuition.label}: {siteConfig.seasonTuition.amount}.
          </p>
          <p className="mt-2 max-w-2xl text-sm text-white/60">
            {siteConfig.seasonTuition.scholarshipNote}
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {teams.map((team) => (
              <article
                key={team.name}
                className="rounded-sm border border-white/10 bg-ink p-6 sm:p-8"
              >
                <p className="text-sm font-bold tracking-[0.16em] text-crimson">
                  {team.focus.toUpperCase()}
                </p>
                <h3 className="font-display mt-2 text-3xl tracking-wide text-paper">
                  {team.name}
                </h3>
                <p className="mt-4 text-white/75">{team.summary}</p>
                <ul className="mt-5 space-y-2 text-sm text-white/80">
                  {team.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span className="mt-1 h-2 w-2 shrink-0 bg-crimson" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="schedule" className="scroll-mt-28 border-b border-white/10">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
          <p className="text-sm font-bold tracking-[0.18em] text-crimson">
            SPRING 2027
          </p>
          <h2 className="font-display mt-2 text-4xl tracking-wide text-paper sm:text-5xl">
            SCHEDULE & TRYOUTS
          </h2>
          <p className="mt-4 max-w-2xl text-white/75">
            Spring 2027 tryout dates, the {siteConfig.tryoutFee.amount} tryout
            fee, practices, and the Tentative Tournament Schedule for U14 and
            U17 are listed below.{" "}
            {siteConfig.tryouts.sessions
              .map((session) => `${session.group} tryouts run ${session.time}`)
              .join(" and ")}
            .
          </p>

          <div id="tryouts" className="mt-10 grid scroll-mt-28 gap-6 lg:grid-cols-3">
            <article className="rounded-sm border border-crimson/40 bg-panel p-6">
              <p className="text-xs font-bold tracking-[0.16em] text-crimson">
                TRYOUTS
              </p>
              <h3 className="font-display mt-2 text-2xl tracking-wide">
                {siteConfig.tryouts.primary.label}
              </h3>
              <p className="mt-3 text-lg font-semibold text-paper">
                {siteConfig.tryouts.primary.date}
              </p>
              <ul className="mt-3 space-y-1 text-sm text-white/80">
                {siteConfig.tryouts.sessions.map((session) => (
                  <li key={`primary-${session.group}`}>
                    {session.group}: {session.time}
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-sm border border-crimson/40 bg-panel p-6">
              <p className="text-xs font-bold tracking-[0.16em] text-crimson">
                TRYOUTS
              </p>
              <h3 className="font-display mt-2 text-2xl tracking-wide">
                {siteConfig.tryouts.makeup.label}
              </h3>
              <p className="mt-3 text-sm text-white/75">
                {siteConfig.tryouts.makeup.audience}
              </p>
              <p className="mt-3 text-lg font-semibold text-paper">
                {siteConfig.tryouts.makeup.date}
              </p>
              <ul className="mt-3 space-y-1 text-sm text-white/80">
                {siteConfig.tryouts.sessions.map((session) => (
                  <li key={`makeup-${session.group}`}>
                    {session.group}: {session.time}
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-sm border border-white/10 bg-panel p-6">
              <p className="text-xs font-bold tracking-[0.16em] text-crimson">
                TRYOUT FEE
              </p>
              <h3 className="font-display mt-2 text-2xl tracking-wide">
                {siteConfig.tryoutFee.amount}
              </h3>
              <p className="mt-3 text-white/80">{siteConfig.tryoutFee.note}</p>
            </article>
          </div>

          <article className="mt-6 rounded-sm border border-white/10 bg-panel p-6">
            <p className="text-xs font-bold tracking-[0.16em] text-crimson">
              TRYOUT LOCATION
            </p>
            <h3 className="font-display mt-2 text-2xl tracking-wide text-paper">
              {siteConfig.gym.name}
            </h3>
            <p className="mt-3 text-white/80">{siteConfig.gym.address}</p>
            <p className="mt-4 text-sm text-white/60">{siteConfig.gym.footnote}</p>
          </article>

          <article className="mt-6 rounded-sm border border-white/10 bg-panel p-6">
            <p className="text-xs font-bold tracking-[0.16em] text-crimson">
              PRACTICES
            </p>
            <h3 className="font-display mt-2 text-2xl tracking-wide">
              {siteConfig.practices.label}
            </h3>
            <p className="mt-3 text-lg font-semibold text-paper">
              {siteConfig.practices.days}, {siteConfig.practices.time}
            </p>
            <p className="mt-3 text-white/80">
              {siteConfig.gym.name} ({siteConfig.gym.address})
            </p>
            <p className="mt-2 text-sm text-white/70">
              {siteConfig.practices.window}. {siteConfig.practices.note}
            </p>
          </article>

          <div id="tournaments" className="mt-10 scroll-mt-28">
            <p className="text-xs font-bold tracking-[0.16em] text-crimson">
              TENTATIVE TOURNAMENT SCHEDULE
            </p>
            <h3 className="font-display mt-2 text-3xl tracking-wide text-paper sm:text-4xl">
              {siteConfig.tournaments.heading}
            </h3>
            <p className="mt-2 text-sm font-semibold tracking-wide text-white/80">
              {siteConfig.tournaments.audience}
            </p>
            <p className="mt-3 max-w-2xl text-sm font-semibold text-white/80">
              {siteConfig.tournaments.tentativeNote}
            </p>
            <p className="mt-2 max-w-2xl text-sm text-white/70">
              {siteConfig.tournaments.note}
            </p>

            <ol className="mt-6 grid gap-4 md:grid-cols-2">
              {siteConfig.tournaments.events.map((event, index) => {
                const href = "href" in event ? event.href : undefined;
                const card = (
                  <>
                    <p className="text-xs font-bold tracking-[0.16em] text-crimson">
                      WEEKEND {index + 1}
                      {event.days ? ` • ${event.days.toUpperCase()}` : ""}
                    </p>
                    <p className="mt-2 text-lg font-semibold text-paper">
                      {event.dates}
                    </p>
                    <h4 className="font-display mt-2 text-2xl tracking-wide text-paper">
                      {event.name}
                    </h4>
                    <p className="mt-3 text-sm text-white/75">
                      {event.venue}
                      {event.location ? ` · ${event.location}` : ""}
                    </p>
                    {"status" in event && event.status ? (
                      <p className="mt-2 text-sm italic text-white/60">
                        {event.status}
                      </p>
                    ) : null}
                    {href ? (
                      <p className="mt-4 text-sm font-bold text-crimson">
                        View event & team registration →
                      </p>
                    ) : null}
                  </>
                );

                return (
                  <li key={`${event.dates}-${event.name}`}>
                    {href ? (
                      <Link
                        href={href}
                        className="block h-full rounded-sm border border-crimson/40 bg-panel p-5 transition hover:border-crimson sm:p-6"
                      >
                        {card}
                      </Link>
                    ) : (
                      <div className="h-full rounded-sm border border-white/10 bg-panel p-5 sm:p-6">
                        {card}
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="mt-10">
            <Link
              href={registerUrl}
              className="inline-flex items-center justify-center rounded-sm bg-crimson px-6 py-3.5 text-base font-bold text-paper"
            >
              Register for Tryouts
            </Link>
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-28 border-b border-white/10 bg-panel">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
          <p className="text-sm font-bold tracking-[0.18em] text-crimson">
            ABOUT US
          </p>
          <h2 className="font-display mt-2 text-4xl tracking-wide text-paper sm:text-5xl">
            PROGRAM LEADERSHIP
          </h2>
          <p className="mt-4 max-w-2xl text-white/75">{siteConfig.about.intro}</p>

          <article className="mt-10 rounded-sm border border-crimson/40 bg-ink p-6 sm:p-8">
            <p className="text-xs font-bold tracking-[0.16em] text-crimson">
              {siteConfig.about.director.role.toUpperCase()}
            </p>
            <h3 className="font-display mt-2 text-3xl tracking-wide text-paper">
              {siteConfig.about.director.name}
            </h3>
            <p className="mt-4 max-w-3xl text-white/75">
              {siteConfig.about.director.bio}
            </p>
          </article>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {siteConfig.about.coaches.map((coach, index) => (
              <article
                key={`${coach.name}-${coach.role}-${index}`}
                className="rounded-sm border border-white/10 bg-ink p-6"
              >
                <p className="text-xs font-bold tracking-[0.16em] text-crimson">
                  {coach.role.toUpperCase()}
                </p>
                <h3 className="font-display mt-2 text-2xl tracking-wide text-paper">
                  {coach.name}
                </h3>
                <p className="mt-3 text-sm text-white/75">{coach.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-28 bg-panel">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold tracking-[0.18em] text-crimson">
              CONTACT
            </p>
            <h2 className="font-display mt-2 text-4xl tracking-wide text-paper sm:text-5xl">
              {siteConfig.staffLabel.toUpperCase()}
            </h2>
            <p className="mt-4 max-w-xl text-white/75">
              Questions about tryouts, rosters, or the Spring 2027 schedule? Reach
              the Hajduk Lions staff directly.
            </p>
          </div>
          <div className="rounded-sm border border-white/10 bg-ink p-6 sm:p-8">
            <dl className="space-y-4 text-white/85">
              <div>
                <dt className="text-xs font-bold tracking-[0.16em] text-crimson">
                  PROGRAM
                </dt>
                <dd className="mt-1 text-lg text-paper">{siteConfig.legalName}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold tracking-[0.16em] text-crimson">
                  COACH
                </dt>
                <dd className="mt-1 text-lg text-paper">{siteConfig.staffLabel}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold tracking-[0.16em] text-crimson">
                  EMAIL
                </dt>
                <dd className="mt-1 text-lg">
                  <a
                    className="text-paper underline-offset-4 hover:underline"
                    href={`mailto:${siteConfig.contactEmail}`}
                  >
                    {siteConfig.contactEmail}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold tracking-[0.16em] text-crimson">
                  LOCATION
                </dt>
                <dd className="mt-1 text-lg text-paper">{siteConfig.location}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
