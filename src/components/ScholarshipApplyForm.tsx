"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { EmailLink } from "@/components/EmailLink";
import { siteConfig } from "@/config/site";
import {
  validateScholarshipApplication,
  type ScholarshipApplicationInput,
  type ScholarshipFieldErrors,
} from "@/lib/scholarship-application";

const emptyForm: ScholarshipApplicationInput = {
  playerName: "",
  division: "",
  parentName: "",
  parentEmail: "",
  parentPhone: "",
  householdSize: "",
  incomeRange: "",
  whyJoin: "",
  priorExperience: "",
  financialNeed: "",
  company: "",
};

export function ScholarshipApplyForm() {
  const [form, setForm] = useState<ScholarshipApplicationInput>(emptyForm);
  const [errors, setErrors] = useState<ScholarshipFieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  function update<K extends keyof ScholarshipApplicationInput>(
    key: K,
    value: ScholarshipApplicationInput[K],
  ) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const local = validateScholarshipApplication(form);
    if (!local.ok) {
      setErrors(local.errors);
      setStatus("error");
      setMessage("Please fix the highlighted fields.");
      return;
    }

    setStatus("submitting");
    setErrors({});
    setMessage("");

    try {
      const response = await fetch("/api/scholarship-apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await response.json()) as {
        ok: boolean;
        message?: string;
        errors?: ScholarshipFieldErrors;
      };

      if (!response.ok || !data.ok) {
        setErrors(data.errors ?? {});
        setStatus("error");
        setMessage(data.message ?? "The application could not be sent. Please try again.");
        return;
      }

      setStatus("success");
      setMessage(data.message ?? "Application received.");
    } catch {
      setStatus("error");
      setMessage(
        `Network error. Please try again or email ${siteConfig.emails.coach}.`,
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-sm border border-white/10 bg-panel p-6 sm:p-8">
        <p className="text-sm font-bold tracking-[0.18em] text-crimson">
          RECEIVED
        </p>
        <h2 className="font-display mt-2 text-4xl tracking-wide text-paper">
          THANK YOU
        </h2>
        <p className="mt-4 text-white/80">
          Thanks, {form.parentName || "family"}. We received the confidential
          scholarship note for {form.playerName || "your player"} ({form.division || "Hajduk Lions"}).
        </p>
        <ol className="mt-6 list-decimal space-y-2 pl-5 text-white/80">
          <li>
            {siteConfig.staffLabel} will review this privately and follow up at{" "}
            {form.parentEmail || "your email"}.
          </li>
          <li>
            This note stays with the coaching staff. It is not posted or shared
            with other families.
          </li>
          <li>
            Questions? Email{" "}
            <EmailLink
              email={siteConfig.emails.coach}
              subject="Hajduk Lions scholarship question"
              className="text-paper underline-offset-4 hover:underline"
            />
            .
          </li>
        </ol>
        <Link
          href="/"
          className="mt-8 inline-flex items-center justify-center rounded-sm bg-crimson px-6 py-3.5 text-base font-bold text-paper"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-sm border border-white/10 bg-panel p-5 sm:p-8"
      noValidate
    >
      <div className="grid gap-5">
        <Field label="Player Full Name" error={errors.playerName} required>
          <input
            className={inputClass(errors.playerName)}
            value={form.playerName}
            onChange={(event) => update("playerName", event.target.value)}
            autoComplete="name"
            required
          />
        </Field>

        <Field label="Team / Division" error={errors.division} required>
          <select
            className={inputClass(errors.division)}
            value={form.division}
            onChange={(event) => update("division", event.target.value)}
            required
          >
            <option value="">Select U14 or U17</option>
            {siteConfig.scholarship.divisions.map((division) => (
              <option key={division} value={division}>
                {division}
              </option>
            ))}
          </select>
        </Field>

        <Field
          label="Parent / Guardian Full Name"
          error={errors.parentName}
          required
        >
          <input
            className={inputClass(errors.parentName)}
            value={form.parentName}
            onChange={(event) => update("parentName", event.target.value)}
            autoComplete="name"
            required
          />
        </Field>

        <Field label="Parent / Guardian Email" error={errors.parentEmail} required>
          <input
            type="email"
            className={inputClass(errors.parentEmail)}
            value={form.parentEmail}
            onChange={(event) => update("parentEmail", event.target.value)}
            autoComplete="email"
            required
          />
        </Field>

        <Field label="Parent / Guardian Phone" error={errors.parentPhone} required>
          <input
            type="tel"
            className={inputClass(errors.parentPhone)}
            value={form.parentPhone}
            onChange={(event) => update("parentPhone", event.target.value)}
            autoComplete="tel"
            required
          />
        </Field>

        <Field label="Household Size" error={errors.householdSize} required>
          <input
            type="number"
            min={1}
            max={20}
            className={inputClass(errors.householdSize)}
            value={form.householdSize}
            onChange={(event) => update("householdSize", event.target.value)}
            required
          />
        </Field>

        <Field
          label="Approximate Annual Household Income Range"
          error={errors.incomeRange}
        >
          <select
            className={inputClass(errors.incomeRange)}
            value={form.incomeRange}
            onChange={(event) => update("incomeRange", event.target.value)}
          >
            <option value="">Optional — select a range</option>
            {siteConfig.scholarship.incomeRanges.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </Field>

        <Field
          label="Why does your player want to join Hajduk Lions?"
          error={errors.whyJoin}
          required
        >
          <textarea
            className={`${inputClass(errors.whyJoin)} min-h-28`}
            value={form.whyJoin}
            onChange={(event) => update("whyJoin", event.target.value)}
            required
          />
        </Field>

        <Field
          label="Any prior AAU or club basketball experience?"
          error={errors.priorExperience}
        >
          <textarea
            className={`${inputClass(errors.priorExperience)} min-h-28`}
            value={form.priorExperience}
            onChange={(event) => update("priorExperience", event.target.value)}
            placeholder="Optional"
          />
        </Field>

        <Field
          label="Short note on financial need / support requested"
          error={errors.financialNeed}
          required
        >
          <textarea
            className={`${inputClass(errors.financialNeed)} min-h-28`}
            value={form.financialNeed}
            onChange={(event) => update("financialNeed", event.target.value)}
            required
          />
        </Field>

        <div className="hidden" aria-hidden="true">
          <label>
            Company
            <input
              tabIndex={-1}
              autoComplete="off"
              value={form.company}
              onChange={(event) => update("company", event.target.value)}
            />
          </label>
        </div>
      </div>

      {message ? (
        <p className="mt-5 text-sm font-semibold text-crimson" role="alert">
          {message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-6 inline-flex w-full items-center justify-center rounded-sm bg-crimson px-6 py-3.5 text-base font-bold text-paper disabled:opacity-70 sm:w-auto"
      >
        {status === "submitting" ? "Submitting..." : "Submit Application"}
      </button>
    </form>
  );
}

function Field({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-bold tracking-wide text-paper">
        {label}
        {required ? <span className="text-crimson"> *</span> : null}
      </span>
      {children}
      {error ? <span className="mt-1.5 block text-sm text-crimson">{error}</span> : null}
    </label>
  );
}

function inputClass(error?: string) {
  return `w-full rounded-sm border bg-ink px-3 py-3 text-base text-paper outline-none transition ${
    error ? "border-crimson" : "border-white/15 focus:border-crimson"
  }`;
}
