import Image from "next/image";
import Link from "next/link";
import { EmailLink } from "@/components/EmailLink";
import { registrationHref, siteConfig } from "@/config/site";

export function Footer() {
  const socials = [
    { label: "Instagram", href: siteConfig.social.instagram },
    { label: "Facebook", href: siteConfig.social.facebook },
    { label: "X", href: siteConfig.social.x },
  ].filter((item) => item.href);

  return (
    <footer className="border-t border-white/10 bg-panel">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Image
            src="/hajduk-lions-logo-navbar.png"
            alt=""
            width={38}
            height={52}
            className="h-[52px] w-auto bg-transparent object-contain"
          />
          <div>
            <p className="font-display tracking-[0.14em] text-paper">
              {siteConfig.shortName}
            </p>
            <p className="text-sm text-white/70">{siteConfig.legalName}</p>
          </div>
        </div>

        <div className="text-sm text-white/75">
          <p>{siteConfig.location}</p>
          <EmailLink
            email={siteConfig.emails.general}
            subject="Hajduk Lions general inquiry"
            className="text-paper underline-offset-4 hover:underline"
          />
          <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
            <Link
              href={siteConfig.sponsorships.href}
              className="text-paper underline-offset-4 hover:underline"
            >
              {siteConfig.sponsorships.navLabel}
            </Link>
            <Link
              href={siteConfig.faq.href}
              className="text-paper underline-offset-4 hover:underline"
            >
              {siteConfig.faq.navLabel}
            </Link>
            <Link
              href={siteConfig.refundPolicy.href}
              className="text-paper underline-offset-4 hover:underline"
            >
              {siteConfig.refundPolicy.navLabel}
            </Link>
            <Link
              href={siteConfig.privacyPolicy.href}
              className="text-paper underline-offset-4 hover:underline"
            >
              {siteConfig.privacyPolicy.navLabel}
            </Link>
          </p>
          {socials.length > 0 ? (
            <p className="mt-2 flex flex-wrap gap-3">
              {socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="hover:text-paper"
                  target="_blank"
                  rel="noreferrer"
                >
                  {item.label}
                </a>
              ))}
            </p>
          ) : null}
        </div>

        <Link
          href={registrationHref()}
          className="inline-flex items-center justify-center rounded-sm bg-crimson px-4 py-2.5 text-sm font-bold text-paper"
        >
          Register for Tryouts
        </Link>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-white/55">
        © {siteConfig.copyrightYear} {siteConfig.legalName}. All rights reserved.
      </div>
    </footer>
  );
}
