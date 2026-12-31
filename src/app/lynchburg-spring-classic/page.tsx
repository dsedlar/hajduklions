import type { Metadata } from "next";
import Link from "next/link";
import { CrimsonCtaBand } from "@/components/CrimsonCtaBand";
import { EmailLink } from "@/components/EmailLink";
import { SiteShell } from "@/components/SiteShell";
import { TournamentRegisterForm } from "@/components/TournamentRegisterForm";
import { mailtoHref, siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: siteConfig.lynchburgSpringClassic.name,
  description: `${siteConfig.lynchburgSpringClassic.name} · Tentative Tournament Schedule · ${siteConfig.lynchburgSpringClassic.dates} · ${siteConfig.gym.name}, ${siteConfig.location}. Dates and events are tentative and subject to change.`,
};

export default function LynchburgSpringClassicPage() {
  return (
    <SiteShell>
      <section className="border-b border-white/10">
        <div className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
          <p className="text-sm font-bold tracking-[0.18em] text-crimson">
            TENTATIVE TOURNAMENT SCHEDULE
          </p>
          <h1 className="font-display mt-2 text-4xl tracking-wide text-paper sm:text-6xl">
            {siteConfig.lynchburgSpringClassic.name.toUpperCase()}
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-white/80">
            {siteConfig.lynchburgSpringClassic.dates}
          </p>
          <p className="mt-3 max-w-3xl text-base font-semibold text-white/80">
            {siteConfig.lynchburgSpringClassic.tentativeNote}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/lynchburg-spring-classic#register"
              className="inline-flex items-center justify-center rounded-sm bg-crimson px-6 py-3.5 text-base font-bold text-paper"
            >
              Team Registration
            </Link>
            <p className="text-sm text-white/75 sm:text-base">
              Team-entry questions:{" "}
              <EmailLink
                email={siteConfig.emails.tournaments}
                subject="Lynchburg Spring Classic team entry inquiry"
                className="font-semibold text-paper underline-offset-4 hover:underline"
              />
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <article className="rounded-sm border border-white/10 bg-panel p-6">
              <p className="text-xs font-bold tracking-[0.16em] text-crimson">
                TENTATIVE DATES
              </p>
              <h2 className="font-display mt-2 text-2xl tracking-wide text-paper">
                {siteConfig.lynchburgSpringClassic.dates}
              </h2>
              <p className="mt-3 text-sm text-white/70">
                {siteConfig.lynchburgSpringClassic.tentativeNote}
              </p>
            </article>

            <article className="rounded-sm border border-white/10 bg-panel p-6">
              <p className="text-xs font-bold tracking-[0.16em] text-crimson">
                LOCATION
              </p>
              <h2 className="font-display mt-2 text-2xl tracking-wide text-paper">
                {siteConfig.gym.name}
              </h2>
              <p className="mt-3 text-white/80">{siteConfig.gym.address}</p>
              <p className="mt-2 text-sm italic text-white/60">
                {siteConfig.lynchburgSpringClassic.venueStatus}
              </p>
              <p className="mt-3 text-sm text-white/60">{siteConfig.gym.footnote}</p>
            </article>

            <article className="crimson-surface rounded-sm bg-crimson p-6 text-paper md:col-span-2">
              <p className="text-xs font-bold tracking-[0.16em] text-paper">
                FORMAT & CAPACITY
              </p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                <li className="text-paper">
                  {siteConfig.lynchburgSpringClassic.format.teamCap}
                </li>
                <li className="text-paper">
                  {siteConfig.lynchburgSpringClassic.format.divisionsLabel}
                </li>
                <li className="text-paper">
                  {siteConfig.lynchburgSpringClassic.format.courts}
                </li>
                <li className="text-paper">
                  {siteConfig.lynchburgSpringClassic.format.guarantee}
                </li>
              </ul>
              <p className="mt-4 text-sm text-paper">
                {siteConfig.lynchburgSpringClassic.format.extras}
              </p>
            </article>

            <article className="rounded-sm border border-crimson/40 bg-panel p-6">
              <p className="text-xs font-bold tracking-[0.16em] text-crimson">
                TEAM ENTRY FEE
              </p>
              <h2 className="font-display mt-2 text-3xl tracking-wide text-paper">
                {siteConfig.lynchburgSpringClassic.entryFee.standard}
              </h2>
              <p className="mt-3 text-white/80">
                {siteConfig.lynchburgSpringClassic.entryFee.discounted}
              </p>
              <p className="mt-3 text-sm text-white/70">
                {siteConfig.lynchburgSpringClassic.entryFee.ageBased}
              </p>
              <p className="mt-3 text-sm italic text-white/60">
                {siteConfig.lynchburgSpringClassic.entryFee.registrationNote}
              </p>
            </article>

            <article className="rounded-sm border border-white/10 bg-panel p-6">
              <p className="text-xs font-bold tracking-[0.16em] text-crimson">
                SPECTATOR GATE
              </p>
              <h2 className="font-display mt-2 text-3xl tracking-wide text-paper">
                {siteConfig.lynchburgSpringClassic.spectatorGate.daily}
              </h2>
              <p className="mt-3 text-white/80">
                {siteConfig.lynchburgSpringClassic.spectatorGate.weekend}
              </p>
            </article>
          </div>
        </div>
      </section>

      <CrimsonCtaBand
        eyebrow="TEAM REGISTRATION"
        heading="ENTER YOUR TEAM"
        body={
          <>
            Outside AAU and travel teams can submit an entry for{" "}
            {siteConfig.lynchburgSpringClassic.name}.{" "}
            {siteConfig.lynchburgSpringClassic.entryFee.registrationNote}.
            Team-entry questions:{" "}
            <EmailLink
              email={siteConfig.emails.tournaments}
              subject="Lynchburg Spring Classic team entry inquiry"
              className="font-semibold text-paper underline underline-offset-4 hover:no-underline"
            />
            .
          </>
        }
        primary={{
          href: "/lynchburg-spring-classic#register",
          label: "Team Registration",
        }}
        secondary={{
          href: mailtoHref(
            siteConfig.emails.tournaments,
            "Lynchburg Spring Classic team entry inquiry",
          ),
          label: `Email ${siteConfig.emails.tournaments}`,
        }}
      />

      <section id="register" className="scroll-mt-28">
        <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
          <p className="text-sm font-bold tracking-[0.18em] text-crimson">
            TEAM REGISTRATION
          </p>
          <h2 className="font-display mt-2 text-4xl tracking-wide text-paper">
            ENTER YOUR TEAM
          </h2>
          <p className="mt-4 text-white/75">
            Outside AAU and travel teams can submit an entry for{" "}
            {siteConfig.lynchburgSpringClassic.name}. No payment is collected
            online yet. Team-entry questions:{" "}
            <EmailLink
              email={siteConfig.emails.tournaments}
              subject="Lynchburg Spring Classic team entry inquiry"
              className="font-semibold text-paper underline-offset-4 hover:underline"
            />
            .
          </p>
          <div className="mt-8">
            <TournamentRegisterForm />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
