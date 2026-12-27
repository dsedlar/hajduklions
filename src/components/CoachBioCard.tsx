"use client";

import { useEffect, useId, useRef, useState } from "react";

type CoachBio = string | readonly string[];

function isFullBio(bio: CoachBio): bio is readonly string[] {
  return Array.isArray(bio);
}

export function CoachBioCard({
  name,
  role,
  summary,
  bio,
  featured = false,
}: {
  name: string;
  role: string;
  summary?: string;
  bio: CoachBio;
  featured?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const fullBio = isFullBio(bio) ? bio : null;
  const cardCopy = summary ?? (typeof bio === "string" ? bio : bio[0]);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const trigger = triggerRef.current;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      trigger?.focus();
    };
  }, [open]);

  return (
    <>
      <article
        className={`flex h-full flex-col rounded-sm bg-ink ${
          featured
            ? "border border-crimson/40 p-6 sm:p-8"
            : "border border-white/10 p-6"
        }`}
      >
        <p className="text-xs font-bold tracking-[0.16em] text-crimson">
          {role.toUpperCase()}
        </p>
        <h3
          className={`font-display mt-2 tracking-wide text-paper ${
            featured ? "text-3xl" : "text-2xl"
          }`}
        >
          {name}
        </h3>
        <p
          className={`mt-4 text-white/75 ${
            featured ? "max-w-3xl" : "text-sm leading-6"
          }`}
        >
          {cardCopy}
        </p>
        {fullBio ? (
          <button
            ref={triggerRef}
            type="button"
            className="mt-5 inline-flex self-start text-sm font-bold tracking-wide text-crimson underline-offset-4 hover:underline"
            onClick={() => setOpen(true)}
          >
            Read full bio
          </button>
        ) : null}
      </article>

      {open && fullBio ? (
        <div className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6">
          <button
            type="button"
            aria-label="Close full bio"
            className="absolute inset-0 bg-black/75"
            onClick={() => setOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="relative z-10 flex max-h-[92vh] w-full max-w-3xl flex-col rounded-t-sm border border-white/10 bg-panel shadow-2xl sm:max-h-[85vh] sm:rounded-sm"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
              <div>
                <p className="text-xs font-bold tracking-[0.16em] text-crimson">
                  {role.toUpperCase()}
                </p>
                <h3
                  id={titleId}
                  className="font-display mt-1 text-2xl tracking-wide text-paper sm:text-3xl"
                >
                  {name}
                </h3>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-white/15 text-lg leading-none text-paper hover:border-crimson"
                onClick={() => setOpen(false)}
              >
                <span className="sr-only">Close</span>
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <div className="space-y-4 overflow-y-auto px-5 py-5 text-sm leading-6 text-white/80 sm:px-6 sm:text-base sm:leading-7">
              {fullBio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
