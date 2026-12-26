"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";

function PaymentAction({
  href,
  label,
  onPlaceholder,
}: {
  href: string;
  label: string;
  onPlaceholder: () => void;
}) {
  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center justify-center rounded-sm bg-crimson px-5 py-3 text-sm font-bold text-paper sm:text-base"
      >
        {label}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onPlaceholder}
      className="inline-flex items-center justify-center rounded-sm border border-crimson/60 bg-crimson/15 px-5 py-3 text-sm font-bold text-paper sm:text-base"
    >
      {label}
    </button>
  );
}

export function PaymentPlaceholder() {
  const [notice, setNotice] = useState("");
  const placeholderMode =
    !siteConfig.tryoutPaymentUrl || !siteConfig.tuitionPaymentUrl;

  return (
    <article className="rounded-sm border border-white/10 bg-panel p-5">
      <p className="text-xs font-bold tracking-[0.16em] text-crimson">
        {placeholderMode ? "TEST / PRE-LAUNCH MODE" : "ONLINE PAYMENTS"}
      </p>
      <h2 className="font-display mt-2 text-2xl tracking-wide text-paper">
        {siteConfig.payments.heading}
      </h2>
      <p className="mt-3 text-sm leading-6 text-white/65">
        {siteConfig.payments.placeholderNote}
      </p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <PaymentAction
          href={siteConfig.tryoutPaymentUrl}
          label={siteConfig.payments.tryoutLabel}
          onPlaceholder={() =>
            setNotice("No live charge was collected. Checkout stays in placeholder mode until registration opens.")
          }
        />
        <PaymentAction
          href={siteConfig.tuitionPaymentUrl}
          label={siteConfig.payments.tuitionLabel}
          onPlaceholder={() =>
            setNotice("No live charge was collected. Checkout stays in placeholder mode until registration opens.")
          }
        />
      </div>
      {notice ? (
        <p className="mt-4 text-sm leading-6 text-white/75" role="status">
          {notice}
        </p>
      ) : null}
    </article>
  );
}
