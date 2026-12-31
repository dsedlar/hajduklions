"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { EmailLink } from "@/components/EmailLink";
import { siteConfig } from "@/config/site";
import {
  validateRegistration,
  type FieldErrors,
  type RegistrationInput,
} from "@/lib/registration";

const emptyForm: RegistrationInput = {
  playerName: "",
  ageGroup: "",
  graduationYear: "",
  school: "",
  position: "",
  parentName: "",
  parentEmail: "",
  parentPhone: "",
  notes: "",
  company: "",
};

export function RegisterForm() {
  const [form, setForm] = useState<RegistrationInput>(emptyForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  const yearOptions = useMemo(() => siteConfig.graduationYears, []);

  function update<K extends keyof RegistrationInput>(
    key: K,
    value: RegistrationInput[K],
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
    const local = validateRegistration(form);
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
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await response.json()) as {
        ok: boolean;
        message?: string;
        errors?: FieldErrors;
      };

      if (!response.ok || !data.ok) {
        setErrors(data.errors ?? {});
        setStatus("error");
        setMessage(data.message ?? "Registration failed. Please try again.");
        return;
      }

      setStatus("success");
      setMessage(data.message ?? "Registration received.");
    } catch {
      setStatus("error");
      setMessage(
        `Network error. Please try again or email ${siteConfig.emails.tryouts}.`,
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-sm border border-white/10 bg-panel p-6 sm:p-8">
        <p className="text-sm font-bold tracking-[0.18em] text-crimson">
          CONFIRMED
        </p>
        <h2 className="font-display mt-2 text-4xl tracking-wide text-paper">
          YOU ARE ON THE LIST
        </h2>
        <p className="mt-4 text-white/80">
          Thanks, {form.parentName || "family"}. We received the tryout
          registration for {form.playerName || "your player"} ({form.ageGroup}).
        </p>
        <ol className="mt-6 list-decimal space-y-2 pl-5 text-white/80">
          <li>Watch {form.parentEmail || "your email"} for next steps from {siteConfig.staffLabel}.</li>
          <li>
            {siteConfig.tryouts.primary.label}: {siteConfig.tryouts.primary.date}.{" "}
            {siteConfig.tryouts.makeup.label} ({siteConfig.tryouts.makeup.audience}):{" "}
            {siteConfig.tryouts.makeup.date}.{" "}
            {siteConfig.tryouts.sessions
              .map((session) => `${session.group} ${session.time}`)
              .join("; ")}
            . Tryout fee: {siteConfig.tryoutFee.amount}. {siteConfig.tryoutFee.note}{" "}
            {siteConfig.seasonTuition.label}: {siteConfig.seasonTuition.amount}.{" "}
            {siteConfig.seasonTuition.scholarshipNote}. Location:{" "}
            {siteConfig.gym.name}, {siteConfig.gym.address}.
          </li>
          <li>
            Questions? Email{" "}
            <EmailLink
              email={siteConfig.emails.tryouts}
              subject="Hajduk Lions Spring 2027 tryout question"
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
        <Field
          label="Player Full Name"
          error={errors.playerName}
          required
        >
          <input
            className={inputClass(errors.playerName)}
            value={form.playerName}
            onChange={(event) => update("playerName", event.target.value)}
            autoComplete="name"
            required
          />
        </Field>

        <Field label="Age Group" error={errors.ageGroup} required>
          <select
            className={inputClass(errors.ageGroup)}
            value={form.ageGroup}
            onChange={(event) => update("ageGroup", event.target.value)}
            required
          >
            <option value="">Select age group</option>
            {siteConfig.ageGroups.map((group) => (
              <option key={group} value={group}>
                {group}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Graduation Year" error={errors.graduationYear} required>
          <select
            className={inputClass(errors.graduationYear)}
            value={form.graduationYear}
            onChange={(event) => update("graduationYear", event.target.value)}
            required
          >
            <option value="">Select year</option>
            {yearOptions.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Current School" error={errors.school} required>
          <input
            className={inputClass(errors.school)}
            value={form.school}
            onChange={(event) => update("school", event.target.value)}
            required
          />
        </Field>

        <Field label="Primary Position" error={errors.position} required>
          <select
            className={inputClass(errors.position)}
            value={form.position}
            onChange={(event) => update("position", event.target.value)}
            required
          >
            <option value="">Select position</option>
            {siteConfig.positions.map((position) => (
              <option key={position.value} value={position.value}>
                {position.label}
              </option>
            ))}
          </select>
        </Field>

        <Field
          label="Parent/Guardian Full Name"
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

        <Field label="Parent Email" error={errors.parentEmail} required>
          <input
            type="email"
            className={inputClass(errors.parentEmail)}
            value={form.parentEmail}
            onChange={(event) => update("parentEmail", event.target.value)}
            autoComplete="email"
            required
          />
        </Field>

        <Field label="Parent Phone" error={errors.parentPhone} required>
          <input
            type="tel"
            className={inputClass(errors.parentPhone)}
            value={form.parentPhone}
            onChange={(event) => update("parentPhone", event.target.value)}
            autoComplete="tel"
            required
          />
        </Field>

        <Field label="Player Notes / Experience" error={errors.notes}>
          <textarea
            className={`${inputClass(errors.notes)} min-h-28`}
            value={form.notes}
            onChange={(event) => update("notes", event.target.value)}
            placeholder="Optional: teams, experience, or anything Coach Sedlar should know."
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
        {status === "submitting" ? "Submitting..." : "Submit Registration"}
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
