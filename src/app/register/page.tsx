import type { Metadata } from "next";
import Link from "next/link";
import { EmailLink } from "@/components/EmailLink";
import { HandbookDownload } from "@/components/HandbookDownload";
import { PaymentPlaceholder } from "@/components/PaymentPlaceholder";
import { PhilosophyBlurb } from "@/components/PhilosophyBlurb";
import { RegisterForm } from "@/components/RegisterForm";
import { SiteShell } from "@/components/SiteShell";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Register for Tryouts",
  description: `Register a player for ${siteConfig.name} Spring 2027 tryouts in ${siteConfig.location}.`,
};

export default function RegisterPage() {
  return (
    <SiteShell>
      <section className="border-b border-white/10">
        <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
          <p className="text-sm font-bold tracking-[0.18em] text-crimson">
            SPRING 2027 TRYOUTS
          </p>
          <h1 className="font-display mt-2 text-4xl tracking-wide text-paper sm:text-5xl">
            PLAYER REGISTRATION
          </h1>
          <p className="mt-4 text-white/75">
            Register a U14 or U17 player for Hajduk Lions Spring AAU.{" "}
            {siteConfig.coachName} and staff will follow up with check-in
            details and next steps. Tryout questions:{" "}
            <EmailLink
              email={siteConfig.emails.tryouts}
              subject="Hajduk Lions Spring 2027 tryout question"
              className="font-semibold text-paper underline-offset-4 hover:underline"
            />
            .
          </p>

          <div className="mt-6">
            <HandbookDownload />
          </div>

          <div className="mt-6">
            <PhilosophyBlurb compact />
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <article className="crimson-surface rounded-sm bg-crimson p-5 text-paper">
              <p className="text-xs font-bold tracking-[0.16em] text-paper">
                {siteConfig.tryouts.primary.label.toUpperCase()}
              </p>
              <p className="mt-2 text-lg font-semibold text-paper">
                {siteConfig.tryouts.primary.date}
              </p>
              <ul className="mt-2 space-y-1 text-sm text-paper">
                {siteConfig.tryouts.sessions.map((session) => (
                  <li key={`register-primary-${session.group}`}>
                    {session.group}: {session.time}
                  </li>
                ))}
              </ul>
            </article>
            <article className="crimson-surface rounded-sm bg-crimson p-5 text-paper">
              <p className="text-xs font-bold tracking-[0.16em] text-paper">
                {siteConfig.tryouts.makeup.label.toUpperCase()}
              </p>
              <p className="mt-2 text-sm text-paper">
                {siteConfig.tryouts.makeup.audience}
              </p>
              <p className="mt-2 text-lg font-semibold text-paper">
                {siteConfig.tryouts.makeup.date}
              </p>
              <ul className="mt-2 space-y-1 text-sm text-paper">
                {siteConfig.tryouts.sessions.map((session) => (
                  <li key={`register-makeup-${session.group}`}>
                    {session.group}: {session.time}
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <article className="mt-4 rounded-sm border border-white/10 bg-panel p-5">
            <p className="text-xs font-bold tracking-[0.16em] text-crimson">
              TRYOUT FEE
            </p>
            <p className="mt-2 text-lg font-semibold text-paper">
              {siteConfig.tryoutFee.amount}
            </p>
            <p className="mt-2 text-sm text-white/70">{siteConfig.tryoutFee.note}</p>
          </article>

          <article className="mt-4 rounded-sm border border-white/10 bg-panel p-5">
            <p className="text-xs font-bold tracking-[0.16em] text-crimson">
              SEASON TUITION
            </p>
            <p className="mt-2 text-lg font-semibold text-paper">
              {siteConfig.seasonTuition.amount}
            </p>
            <p className="mt-2 text-sm text-white/70">
              {siteConfig.seasonTuition.label}
            </p>
            <p className="mt-2 text-sm text-white/60">
              {siteConfig.seasonTuition.scholarshipNote}
            </p>
          </article>

          <article className="mt-4 rounded-sm border border-white/10 bg-panel p-5">
            <p className="text-xs font-bold tracking-[0.16em] text-crimson">
              TENTATIVE TOURNAMENT SCHEDULE
            </p>
            <p className="mt-2 text-lg font-semibold text-paper">
              {siteConfig.tournaments.heading}
            </p>
            <p className="mt-2 text-sm text-white/70">
              {siteConfig.tournaments.tentativeNote} U14 and U17 weekend events
              include the Lynchburg Spring Classic and Big Shots dates listed on
              the homepage.
            </p>
            <Link
              href="/#tournaments"
              className="mt-3 inline-flex text-sm font-bold text-crimson underline-offset-4 hover:underline"
            >
              View Tentative Tournament Schedule
            </Link>
          </article>

          <article className="mt-4 rounded-sm border border-white/10 bg-panel p-5">
            <p className="text-xs font-bold tracking-[0.16em] text-crimson">
              LOCATION
            </p>
            <p className="mt-2 text-lg font-semibold text-paper">
              {siteConfig.gym.name}
            </p>
            <p className="mt-2 text-sm text-white/80">{siteConfig.gym.address}</p>
            <p className="mt-3 text-sm text-white/60">{siteConfig.gym.footnote}</p>
          </article>

          <div className="mt-4">
            <PaymentPlaceholder />
          </div>

          <div className="mt-8">
            <RegisterForm />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
