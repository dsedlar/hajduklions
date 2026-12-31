import type { Metadata } from "next";
import Link from "next/link";
import { CrimsonCtaBand } from "@/components/CrimsonCtaBand";
import { EmailLink } from "@/components/EmailLink";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HandbookDownload } from "@/components/HandbookDownload";
import { SiteShell } from "@/components/SiteShell";
import { mailtoHref, registrationHref, siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Parent FAQ",
  description: `Common questions for families considering ${siteConfig.name} Spring 2027 tryouts in ${siteConfig.location}.`,
};

export default function FaqPage() {
  const faqEmail = siteConfig.emails.general;
  const mailto = mailtoHref(
    faqEmail,
    "Hajduk Lions Spring AAU parent question",
  );

  return (
    <SiteShell>
      <section className="border-b border-white/10">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <p className="text-sm font-bold tracking-[0.18em] text-crimson">
            FAMILIES
          </p>
          <h1 className="font-display mt-2 max-w-4xl text-4xl tracking-wide text-paper sm:text-6xl">
            {siteConfig.faq.headline}
          </h1>
          <p className="mt-5 max-w-3xl text-lg text-white/80">
            {siteConfig.faq.intro}{" "}
            <EmailLink
              email={faqEmail}
              subject="Hajduk Lions Spring AAU parent question"
              className="font-semibold text-paper underline-offset-4 hover:underline"
            />
            .
          </p>
          <div className="mt-8">
            <HandbookDownload />
          </div>
          <article className="mt-8 rounded-sm border border-white/10 bg-panel p-5 sm:p-6">
            <p className="text-xs font-bold tracking-[0.16em] text-crimson">
              TENTATIVE TOURNAMENT SCHEDULE
            </p>
            <h2 className="font-display mt-2 text-2xl tracking-wide text-paper sm:text-3xl">
              {siteConfig.tournaments.heading}
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-white/75 sm:text-base">
              {siteConfig.tournaments.tentativeNote} Spring 2027 weekend play
              for U14 and U17 follows the dates listed on the homepage,
              including the Lynchburg Spring Classic.
            </p>
            <Link
              href="/#tournaments"
              className="mt-4 inline-flex text-sm font-bold text-crimson underline-offset-4 hover:underline"
            >
              View Tentative Tournament Schedule
            </Link>
          </article>
        </div>
      </section>

      <section className="border-b border-white/10 bg-panel">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <p className="text-sm font-bold tracking-[0.18em] text-crimson">
            SEASON TUITION
          </p>
          <h2 className="font-display mt-2 max-w-4xl text-3xl tracking-wide text-paper sm:text-4xl">
            {siteConfig.faq.tuition.heading}
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <article className="crimson-surface rounded-sm bg-crimson p-6 text-paper">
              <p className="text-xs font-bold tracking-[0.16em] text-paper">
                INCLUDED IN {siteConfig.seasonTuition.amount} TUITION
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-paper sm:text-base">
                {siteConfig.faq.tuition.included.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-paper" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
            <article className="rounded-sm border border-white/10 bg-ink p-6">
              <p className="text-xs font-bold tracking-[0.16em] text-crimson">
                PAID SEPARATELY BY FAMILIES
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-white/80 sm:text-base">
                {siteConfig.faq.tuition.separate.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/40" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <p className="text-sm font-bold tracking-[0.18em] text-crimson">
            COMMON QUESTIONS
          </p>
          <h2 className="font-display mt-2 text-4xl tracking-wide text-paper">
            TRYOUTS, TEAMS, AND THE SEASON
          </h2>
          <div className="mt-8">
            <FaqAccordion items={siteConfig.faq.items} />
          </div>
        </div>
      </section>

      <CrimsonCtaBand
        eyebrow="NEXT STEP"
        heading="READY FOR TRYOUTS?"
        body={`Register a U14 or U17 player, or email ${siteConfig.staffLabel} with any remaining questions.`}
        primary={{ href: registrationHref(), label: "Register for Tryouts" }}
        secondary={{
          href: mailto,
          label: `Email ${faqEmail}`,
        }}
      />
    </SiteShell>
  );
}
