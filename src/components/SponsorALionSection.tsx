import { EmailLink } from "@/components/EmailLink";
import { mailtoHref, siteConfig } from "@/config/site";

export function SponsorALionSection() {
  const sponsorEmail = siteConfig.emails.sponsors;
  const scholarship = siteConfig.sponsorships.sponsorALion;
  const mailto = mailtoHref(sponsorEmail, scholarship.inquirySubject);

  return (
    <section
      id="sponsor-a-lion"
      className="crimson-surface scroll-mt-28 border-b border-crimson bg-crimson"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <p className="text-sm font-bold tracking-[0.18em] text-paper">
          PLAYER SCHOLARSHIP
        </p>
        <h2 className="font-display mt-2 text-4xl tracking-wide text-paper sm:text-5xl">
          {scholarship.headline}
        </h2>
        <p className="mt-3 max-w-3xl text-lg font-semibold text-paper sm:text-xl">
          {scholarship.subtitle}
        </p>
        <p className="mt-5 max-w-3xl text-base leading-7 text-paper sm:text-lg">
          {scholarship.intro}
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {scholarship.tiers.map((tier) => (
            <article
              key={tier.name}
              className="flex h-full flex-col rounded-sm border border-white/20 bg-ink p-6"
            >
              <p className="font-display text-3xl tracking-wide text-crimson">
                {tier.price}
              </p>
              <h3 className="font-display mt-2 text-2xl tracking-wide text-paper">
                {tier.name}
              </h3>
              <p className="mt-4 text-sm leading-6 text-white/80">{tier.details}</p>
            </article>
          ))}
        </div>

        <aside className="mt-6 rounded-sm border border-white/25 bg-ink/40 p-5 sm:p-6">
          <p className="text-xs font-bold tracking-[0.16em] text-paper">
            TAX & PROGRAM NOTE
          </p>
          <p className="mt-3 text-sm leading-6 text-paper">{scholarship.legal}</p>
        </aside>

        <p className="mt-6 max-w-3xl text-base leading-7 text-paper">
          {scholarship.allocation}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={mailto}
            className="inline-flex items-center justify-center rounded-sm bg-paper px-6 py-3.5 text-base font-bold text-crimson transition hover:bg-[#f2f2f2]"
          >
            Sponsor a Lion
          </a>
          <p className="text-sm text-paper sm:text-base">
            Email{" "}
            <EmailLink
              email={sponsorEmail}
              subject={scholarship.inquirySubject}
              className="font-semibold text-paper underline underline-offset-4 hover:no-underline"
            />
          </p>
        </div>
      </div>
    </section>
  );
}
