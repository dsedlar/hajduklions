import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { TournamentRegisterForm } from "@/components/TournamentRegisterForm";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: siteConfig.lynchburgSpringClassic.name,
  description: `${siteConfig.lynchburgSpringClassic.name} · ${siteConfig.lynchburgSpringClassic.dates} · ${siteConfig.gym.name}, ${siteConfig.location}.`,
};

export default function LynchburgSpringClassicPage() {
  return (
    <SiteShell>
      <section className="border-b border-white/10">
        <div className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
          <p className="text-sm font-bold tracking-[0.18em] text-crimson">
            HOSTED EVENT • MARCH 2027
          </p>
          <h1 className="font-display mt-2 text-4xl tracking-wide text-paper sm:text-6xl">
            {siteConfig.lynchburgSpringClassic.name.toUpperCase()}
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-white/80">
            {siteConfig.lynchburgSpringClassic.dates}
          </p>
          <div className="mt-6">
            <Link
              href="/lynchburg-spring-classic#register"
              className="inline-flex items-center justify-center rounded-sm bg-crimson px-6 py-3.5 text-base font-bold text-paper"
            >
              Team Registration
            </Link>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <article className="rounded-sm border border-white/10 bg-panel p-6">
              <p className="text-xs font-bold tracking-[0.16em] text-crimson">
                DATES
              </p>
              <h2 className="font-display mt-2 text-2xl tracking-wide text-paper">
                {siteConfig.lynchburgSpringClassic.dates}
              </h2>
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

            <article className="rounded-sm border border-white/10 bg-panel p-6 md:col-span-2">
              <p className="text-xs font-bold tracking-[0.16em] text-crimson">
                FORMAT
              </p>
              <p className="mt-3 text-white/80">
                {siteConfig.lynchburgSpringClassic.format}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {siteConfig.lynchburgSpringClassic.divisions.map((division) => (
                  <span
                    key={division}
                    className="rounded-sm border border-white/15 px-3 py-1 text-sm font-semibold text-paper"
                  >
                    {division}
                  </span>
                ))}
              </div>
            </article>

            <article className="rounded-sm border border-crimson/40 bg-panel p-6 md:col-span-2">
              <p className="text-xs font-bold tracking-[0.16em] text-crimson">
                TEAM ENTRY FEE
              </p>
              <h2 className="font-display mt-2 text-3xl tracking-wide text-paper">
                {siteConfig.lynchburgSpringClassic.entryFee.amount}
              </h2>
              <p className="mt-3 text-white/80">
                {siteConfig.lynchburgSpringClassic.entryFee.discountNote}
              </p>
              <p className="mt-2 text-sm italic text-white/60">
                {siteConfig.lynchburgSpringClassic.entryFee.registrationNote}
              </p>
            </article>
          </div>
        </div>
      </section>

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
            online yet.
          </p>
          <div className="mt-8">
            <TournamentRegisterForm />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
