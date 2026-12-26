import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Sponsorships",
  description: `${siteConfig.sponsorships.headline}. Advertising packages for local Lynchburg and Central Virginia businesses.`,
};

export default function SponsorshipsPage() {
  const mailto = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(
    "Hajduk Lions Spring AAU sponsorship inquiry",
  )}`;

  return (
    <SiteShell>
      <section className="border-b border-white/10">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <p className="text-sm font-bold tracking-[0.18em] text-crimson">
            LOCAL BUSINESS PARTNERS
          </p>
          <h1 className="font-display mt-2 max-w-4xl text-4xl tracking-wide text-paper sm:text-6xl">
            {siteConfig.sponsorships.headline}
          </h1>
          <p className="mt-5 max-w-3xl text-lg text-white/80">
            {siteConfig.sponsorships.pitch}
          </p>
          <div className="mt-8">
            <a
              href={mailto}
              className="inline-flex items-center justify-center rounded-sm bg-crimson px-6 py-3.5 text-base font-bold text-paper"
            >
              Inquire About Sponsorship
            </a>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-panel">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <p className="text-sm font-bold tracking-[0.18em] text-crimson">
            SPONSORSHIP & ADVERTISING
          </p>
          <h2 className="font-display mt-2 text-4xl tracking-wide text-paper">
            SPONSORSHIP TIERS
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {siteConfig.sponsorships.tiers.map((tier) => (
              <article
                key={tier.name}
                className="flex h-full flex-col rounded-sm border border-white/10 bg-ink p-6"
              >
                <p className="text-xs font-bold tracking-[0.16em] text-crimson">
                  {tier.price}
                </p>
                <h3 className="font-display mt-2 text-2xl tracking-wide text-paper">
                  {tier.name}
                </h3>
                <p className="mt-4 text-sm leading-6 text-white/75">{tier.details}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-white/10">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <p className="text-sm font-bold tracking-[0.18em] text-crimson">
            À LA CARTE
          </p>
          <h2 className="font-display mt-2 text-4xl tracking-wide text-paper">
            TEAM GEAR ADD-ONS
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {siteConfig.sponsorships.addOns.map((addOn) => (
              <article
                key={addOn.name}
                className="rounded-sm border border-white/10 bg-panel p-5 sm:flex sm:items-start sm:gap-5"
              >
                <p className="font-display text-3xl tracking-wide text-crimson sm:w-28 sm:shrink-0">
                  {addOn.price}
                </p>
                <div>
                  <h3 className="font-display text-2xl tracking-wide text-paper">
                    {addOn.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-white/75">
                    {addOn.details}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-panel">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <p className="text-sm font-bold tracking-[0.18em] text-crimson">
            CLAIM A TIER
          </p>
          <h2 className="font-display mt-2 text-4xl tracking-wide text-paper">
            REQUEST A SPONSORSHIP PACKAGE
          </h2>
          <p className="mt-4 max-w-2xl text-white/75">
            Businesses can claim a sponsorship tier or request a custom package
            by emailing {siteConfig.staffLabel}.
          </p>
          <a
            href={mailto}
            className="mt-6 inline-flex items-center justify-center rounded-sm bg-crimson px-6 py-3.5 text-base font-bold text-paper"
          >
            Email {siteConfig.contactEmail}
          </a>
          <p className="mt-8 max-w-3xl text-sm leading-6 text-white/55">
            {siteConfig.sponsorships.disclosure}
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
