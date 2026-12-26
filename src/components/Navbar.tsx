"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { navLinks, registrationHref, siteConfig } from "@/config/site";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const registerUrl = registrationHref();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/95 backdrop-blur">
      <div className="mx-auto flex h-[72px] w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/hajduk-lions-logo-navbar.png"
            alt="Hajduk Lions"
            width={48}
            height={48}
            className="h-11 w-11 shrink-0 bg-transparent object-contain"
            priority
          />
          <span className="font-display truncate text-lg tracking-[0.14em] text-paper sm:text-xl">
            {siteConfig.shortName}
          </span>
        </Link>

        <nav className="hidden items-center gap-3 xl:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-sm font-semibold tracking-wide text-white/85 transition hover:text-paper"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={registerUrl}
            className="inline-flex items-center whitespace-nowrap rounded-sm bg-crimson px-4 py-2.5 text-sm font-bold tracking-wide text-paper transition hover:bg-[#a50d26]"
          >
            Register for Tryouts
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/15 text-paper xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className="flex flex-col gap-1.5">
            <span
              className={`block h-0.5 w-5 bg-paper transition ${open ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`block h-0.5 w-5 bg-paper transition ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-0.5 w-5 bg-paper transition ${open ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </span>
        </button>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="border-t border-white/10 bg-panel px-4 py-4 xl:hidden"
        >
          <div className="mb-4 flex items-center gap-2.5">
            <Image
              src="/hajduk-lions-logo-navbar.png"
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 bg-transparent object-contain"
            />
            <span className="font-display tracking-[0.14em] text-paper">
              {siteConfig.shortName}
            </span>
          </div>
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-sm px-2 py-3 text-base font-semibold text-paper"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={registerUrl}
              className="mt-2 inline-flex items-center justify-center rounded-sm bg-crimson px-4 py-3 text-base font-bold text-paper"
              onClick={() => setOpen(false)}
            >
              Register for Tryouts
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
