import type { Metadata } from "next";
import { EmailLink } from "@/components/EmailLink";
import { ScholarshipApplyForm } from "@/components/ScholarshipApplyForm";
import { SiteShell } from "@/components/SiteShell";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Scholarship Application",
  description: `Confidential scholarship note for families offered a ${siteConfig.name} roster spot.`,
  robots: {
    index: false,
    follow: false,
  },
};

export default function ScholarshipApplyPage() {
  return (
    <SiteShell>
      <section className="border-b border-white/10">
        <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
          <p className="text-sm font-bold tracking-[0.18em] text-crimson">
            FOR ROSTER FAMILIES
          </p>
          <h1 className="font-display mt-2 text-4xl tracking-wide text-paper sm:text-5xl">
            SCHOLARSHIP APPLICATION
          </h1>
          <p className="mt-4 text-white/75">
            This page is for families whose player has already been offered a
            Hajduk Lions roster spot. Share only what you are comfortable
            sharing. {siteConfig.staffLabel} will review every note privately.
            Questions:{" "}
            <EmailLink
              email={siteConfig.emails.coach}
              subject="Hajduk Lions scholarship question"
              className="font-semibold text-paper underline-offset-4 hover:underline"
            />
            .
          </p>
          <p className="mt-3 text-sm text-white/60">
            No Social Security numbers, tax forms, or document uploads are
            requested.
          </p>
          <div className="mt-8">
            <ScholarshipApplyForm />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
