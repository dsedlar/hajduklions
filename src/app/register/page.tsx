import type { Metadata } from "next";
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
            {siteConfig.coachName} and staff will follow up with gym details,
            check-in, and next steps.
          </p>
          <p className="mt-3 text-sm text-white/60">
            U14 target: {siteConfig.tryouts.u14.date} {siteConfig.tryouts.u14.time}.
            U17 target: {siteConfig.tryouts.u17.date} {siteConfig.tryouts.u17.time}.
          </p>
          <div className="mt-8">
            <RegisterForm />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
