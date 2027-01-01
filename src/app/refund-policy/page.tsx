import type { Metadata } from "next";
import { EmailLink } from "@/components/EmailLink";
import { PolicySection } from "@/components/PolicySection";
import { SiteShell } from "@/components/SiteShell";
import { mailtoHref, siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: `Refund Policy for ${siteConfig.legalName}, a Virginia for-profit LLC operating Hajduk Lions AAU in ${siteConfig.location}. Effective January 1, 2027.`,
};

export default function RefundPolicyPage() {
  const contactEmail = siteConfig.emails.general;
  const mailto = mailtoHref(
    contactEmail,
    "Hajduk Lions refund or medical-exception request",
  );

  return (
    <SiteShell>
      <section className="border-b border-white/10">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <p className="text-sm font-bold tracking-[0.18em] text-crimson">
            FAMILIES
          </p>
          <h1 className="font-display mt-2 max-w-4xl text-4xl tracking-wide text-paper sm:text-6xl">
            REFUND POLICY
          </h1>
          <p className="mt-4 text-sm font-semibold tracking-wide text-white/70">
            Effective January 1, 2027
          </p>
          <p className="mt-5 max-w-3xl text-lg text-white/80">
            This Refund Policy is issued by {siteConfig.legalName}, a Virginia
            for-profit LLC operating Hajduk Lions AAU in {siteConfig.location}.
            It applies to 2027 AAU season tuition and related program costs for
            rostered U14 and U17 players.
          </p>
        </div>
      </section>

      <section className="border-b border-white/10 bg-panel">
        <div className="mx-auto grid w-full max-w-6xl gap-4 px-4 py-12 sm:px-6 sm:py-16 md:grid-cols-2">
          <PolicySection
            eyebrow="BEFORE THE FIRST TOURNAMENT"
            title="Full tuition refund minus $50"
            variant="crimson"
          >
            <p>
              If a family cancels before the team&apos;s first tournament,
              Hajduk Lions LLC will issue a full tuition refund minus a $50
              administrative fee.
            </p>
          </PolicySection>

          <PolicySection
            eyebrow="AFTER THE FIRST TOURNAMENT"
            title="No refunds"
            variant="ink"
          >
            <p>
              No refunds are issued for cancellations after the team&apos;s
              first tournament.
            </p>
          </PolicySection>

          <PolicySection
            eyebrow="UNIFORMS"
            title="Uniform costs are non-refundable"
            variant="ink"
          >
            <p>
              Uniform costs are non-refundable once ordered.
            </p>
          </PolicySection>

          <PolicySection
            eyebrow="MEDICAL EXCEPTIONS"
            title="Medical exceptions apply"
            variant="ink"
          >
            <p>
              Medical exceptions apply. Documented season-ending injuries or
              serious medical conditions are reviewed on a case-by-case basis.
            </p>
          </PolicySection>
        </div>
      </section>

      <section className="border-b border-white/10">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <p className="text-sm font-bold tracking-[0.18em] text-crimson">
            REQUESTS
          </p>
          <h2 className="font-display mt-2 text-3xl tracking-wide text-paper sm:text-4xl">
            HOW TO REQUEST A REFUND OR MEDICAL EXCEPTION
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-7 text-white/80 sm:text-lg">
            Email refund or medical-exception requests to{" "}
            <EmailLink
              email={contactEmail}
              subject="Hajduk Lions refund or medical-exception request"
              className="font-semibold text-paper underline-offset-4 hover:underline"
            />
            . Include the player name, team, and a short description of the
            request. Medical exception requests should include documentation of
            the season-ending injury or serious medical condition.
          </p>
          <a
            href={mailto}
            className="mt-8 inline-flex items-center justify-center rounded-sm bg-crimson px-6 py-3.5 text-base font-bold text-paper"
          >
            Email {contactEmail}
          </a>
        </div>
      </section>
    </SiteShell>
  );
}
