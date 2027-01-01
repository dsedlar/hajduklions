import type { Metadata } from "next";
import { EmailLink } from "@/components/EmailLink";
import { PolicySection } from "@/components/PolicySection";
import { SiteShell } from "@/components/SiteShell";
import { mailtoHref, siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.legalName}, a Virginia for-profit LLC operating Hajduk Lions AAU in ${siteConfig.location}. Effective January 1, 2027.`,
};

const collectedInformation = [
  "Player name",
  "Date of birth",
  "Parent/guardian name and contact information",
  "Emergency contacts",
  "Medical conditions or allergies",
  "Photos and video taken at practices and games",
] as const;

export default function PrivacyPolicyPage() {
  const contactEmail = siteConfig.emails.general;
  const mailto = mailtoHref(contactEmail, "Hajduk Lions privacy request");

  return (
    <SiteShell>
      <section className="border-b border-white/10">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <p className="text-sm font-bold tracking-[0.18em] text-crimson">
            FAMILIES
          </p>
          <h1 className="font-display mt-2 max-w-4xl text-4xl tracking-wide text-paper sm:text-6xl">
            PRIVACY POLICY
          </h1>
          <p className="mt-4 text-sm font-semibold tracking-wide text-white/70">
            Effective January 1, 2027
          </p>
          <p className="mt-5 max-w-3xl text-lg text-white/80">
            This Privacy Policy is issued by {siteConfig.legalName}, a Virginia
            for-profit LLC operating Hajduk Lions AAU in {siteConfig.location}.
            It explains how we collect, use, and protect player and family
            information for the 2027 AAU program.
          </p>
        </div>
      </section>

      <section className="border-b border-white/10 bg-panel">
        <div className="mx-auto grid w-full max-w-6xl gap-4 px-4 py-12 sm:px-6 sm:py-16 md:grid-cols-2">
          <PolicySection
            eyebrow="INFORMATION WE COLLECT"
            title="Player and family records"
            variant="crimson"
          >
            <p>Hajduk Lions LLC collects:</p>
            <ul className="space-y-3">
              {collectedInformation.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-paper" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </PolicySection>

          <PolicySection
            eyebrow="HOW WE SHARE DATA"
            title="Limited sharing only"
            variant="ink"
          >
            <p>
              Player and family information is shared only with coaching staff,
              league/tournament officials, and medical personnel when needed.
              Hajduk Lions LLC never sells or rents this information to third
              parties.
            </p>
          </PolicySection>

          <PolicySection
            eyebrow="PAYMENTS"
            title="Stripe processes payments"
            variant="ink"
          >
            <p>
              Payment processing is handled securely by Stripe. Hajduk Lions LLC
              never stores credit card numbers.
            </p>
          </PolicySection>

          <PolicySection
            eyebrow="PHOTO & VIDEO CONSENT"
            title="Separate from the liability waiver"
            variant="ink"
          >
            <p>
              Photo and video consent is collected through a separate checkbox
              that is independent of the liability waiver. Parents and guardians
              may opt out of promotional photos and video without affecting a
              player&apos;s eligibility.
            </p>
          </PolicySection>

          <div className="md:col-span-2">
            <PolicySection
              eyebrow="PARENT RIGHTS & DELETION"
              title="Access, correction, or deletion"
              variant="ink"
            >
              <p>
                Parents and guardians can request access to, correction of, or
                deletion of their child&apos;s data at any time by emailing{" "}
                <EmailLink
                  email={contactEmail}
                  subject="Hajduk Lions privacy request"
                  className="font-semibold text-paper underline-offset-4 hover:underline"
                />
                .
              </p>
            </PolicySection>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <p className="text-sm font-bold tracking-[0.18em] text-crimson">
            CONTACT
          </p>
          <h2 className="font-display mt-2 text-3xl tracking-wide text-paper sm:text-4xl">
            PRIVACY REQUESTS
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-7 text-white/80 sm:text-lg">
            For access, correction, deletion, or other privacy questions, email{" "}
            <EmailLink
              email={contactEmail}
              subject="Hajduk Lions privacy request"
              className="font-semibold text-paper underline-offset-4 hover:underline"
            />
            .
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
