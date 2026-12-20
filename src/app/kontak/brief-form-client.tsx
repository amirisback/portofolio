"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import type { BriefFormInput } from "@/types/portfolio";
import { generateBriefReference, validateBriefForm } from "@/lib/portfolio";
import { CheckIcon } from "@/app/_components/icons";

export interface BriefFormLabels {
  formTitle: string;
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  projectTypeLabel: string;
  timelineLabel: string;
  budgetLabel: string;
  locationLabel: string;
  locationPlaceholder: string;
  descriptionLabel: string;
  descriptionPlaceholder: string;
  submitButton: string;
  successTitle: string;
  successMessage: string;
  sendAnother: string;
}

interface BriefFormClientProps {
  projectTypes: readonly string[];
  timelineOptions: readonly string[];
  budgetOptions: readonly string[];
  labels: BriefFormLabels;
}

const INITIAL_FORM: BriefFormInput = {
  name: "",
  email: "",
  phone: "",
  projectType: "",
  timeline: "",
  budget: "",
  location: "",
  description: "",
};

export function BriefFormClient({
  projectTypes,
  timelineOptions,
  budgetOptions,
  labels,
}: BriefFormClientProps) {
  const [form, setForm] = useState<BriefFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<
    Partial<Record<keyof BriefFormInput, string>>
  >({});
  const [submitted, setSubmitted] = useState<{
    name: string;
    email: string;
    ref: string;
    projectType: string;
    timeline: string;
    budget: string;
  } | null>(null);

  const updateField = (field: keyof BriefFormInput) => {
    return (
      event: ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >
    ) => {
      const value = event.target.value;
      setForm((prev) => ({ ...prev, [field]: value }));
      if (errors[field]) {
        setErrors((prev) => {
          const next = { ...prev };
          delete next[field];
          return next;
        });
      }
    };
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateBriefForm(form);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    setSubmitted({
      name: form.name.trim(),
      email: form.email.trim(),
      ref: generateBriefReference(),
      projectType: form.projectType,
      timeline: form.timeline,
      budget: form.budget,
    });
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitted(null);
  };

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-border bg-card p-8 sm:p-10"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-sm bg-accent-soft text-accent">
          <CheckIcon width={22} height={22} />
        </div>
        <h2 className="mt-6 font-display text-3xl font-medium text-foreground">
          {labels.successTitle}
        </h2>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          {labels.successMessage
            .replace("{name}", submitted.name)
            .replace("{ref}", submitted.ref)
            .replace("{email}", submitted.email)}
        </p>
        <dl className="mt-8 grid grid-cols-1 gap-4 border-y border-border py-6 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-xs text-muted-foreground">Jenis Proyek</dt>
            <dd className="mt-1 font-medium text-foreground">
              {submitted.projectType}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Estimasi Jadwal</dt>
            <dd className="mt-1 font-medium text-foreground">
              {submitted.timeline}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Rentang Budget</dt>
            <dd className="mt-1 font-medium text-foreground">
              {submitted.budget}
            </dd>
          </div>
        </dl>
        <button
          type="button"
          onClick={handleReset}
          className="mt-8 inline-flex h-11 cursor-pointer items-center justify-center rounded-sm border border-border px-6 text-sm font-medium text-foreground transition-colors hover:bg-muted"
        >
          {labels.sendAnother}
        </button>
      </div>
    );
  }

  const inputClass = (hasError: boolean): string =>
    `mt-2 block w-full rounded-sm border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/75 transition-colors focus:border-accent focus:outline-none ${
      hasError ? "border-destructive" : "border-input"
    }`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-border bg-card p-6 sm:p-8 lg:p-10"
    >
      <h2 className="font-display text-3xl font-medium text-foreground">
        {labels.formTitle}
      </h2>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="brief-name"
            className="block text-xs font-medium text-foreground"
          >
            {labels.nameLabel}
          </label>
          <input
            id="brief-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={form.name}
            onChange={updateField("name")}
            placeholder={labels.namePlaceholder}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "brief-name-error" : undefined}
            className={inputClass(Boolean(errors.name))}
          />
          {errors.name ? (
            <p
              id="brief-name-error"
              className="mt-1.5 text-xs text-destructive"
            >
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="brief-email"
            className="block text-xs font-medium text-foreground"
          >
            {labels.emailLabel}
          </label>
          <input
            id="brief-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={updateField("email")}
            placeholder={labels.emailPlaceholder}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "brief-email-error" : undefined}
            className={inputClass(Boolean(errors.email))}
          />
          {errors.email ? (
            <p
              id="brief-email-error"
              className="mt-1.5 text-xs text-destructive"
            >
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="brief-phone"
            className="block text-xs font-medium text-foreground"
          >
            {labels.phoneLabel}
          </label>
          <input
            id="brief-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={form.phone}
            onChange={updateField("phone")}
            placeholder={labels.phonePlaceholder}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "brief-phone-error" : undefined}
            className={inputClass(Boolean(errors.phone))}
          />
          {errors.phone ? (
            <p
              id="brief-phone-error"
              className="mt-1.5 text-xs text-destructive"
            >
              {errors.phone}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="brief-type"
            className="block text-xs font-medium text-foreground"
          >
            {labels.projectTypeLabel}
          </label>
          <select
            id="brief-type"
            name="projectType"
            required
            value={form.projectType}
            onChange={updateField("projectType")}
            aria-invalid={Boolean(errors.projectType)}
            aria-describedby={
              errors.projectType ? "brief-type-error" : undefined
            }
            className={inputClass(Boolean(errors.projectType))}
          >
            <option value="">Pilih jenis proyek</option>
            {projectTypes.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.projectType ? (
            <p
              id="brief-type-error"
              className="mt-1.5 text-xs text-destructive"
            >
              {errors.projectType}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="brief-timeline"
            className="block text-xs font-medium text-foreground"
          >
            {labels.timelineLabel}
          </label>
          <select
            id="brief-timeline"
            name="timeline"
            required
            value={form.timeline}
            onChange={updateField("timeline")}
            aria-invalid={Boolean(errors.timeline)}
            aria-describedby={
              errors.timeline ? "brief-timeline-error" : undefined
            }
            className={inputClass(Boolean(errors.timeline))}
          >
            <option value="">Pilih jadwal mulai</option>
            {timelineOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.timeline ? (
            <p
              id="brief-timeline-error"
              className="mt-1.5 text-xs text-destructive"
            >
              {errors.timeline}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="brief-budget"
            className="block text-xs font-medium text-foreground"
          >
            {labels.budgetLabel}
          </label>
          <select
            id="brief-budget"
            name="budget"
            required
            value={form.budget}
            onChange={updateField("budget")}
            aria-invalid={Boolean(errors.budget)}
            aria-describedby={errors.budget ? "brief-budget-error" : undefined}
            className={inputClass(Boolean(errors.budget))}
          >
            <option value="">Pilih rentang budget</option>
            {budgetOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.budget ? (
            <p
              id="brief-budget-error"
              className="mt-1.5 text-xs text-destructive"
            >
              {errors.budget}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="brief-location"
            className="block text-xs font-medium text-foreground"
          >
            {labels.locationLabel}
          </label>
          <input
            id="brief-location"
            name="location"
            type="text"
            required
            value={form.location}
            onChange={updateField("location")}
            placeholder={labels.locationPlaceholder}
            aria-invalid={Boolean(errors.location)}
            aria-describedby={
              errors.location ? "brief-location-error" : undefined
            }
            className={inputClass(Boolean(errors.location))}
          />
          {errors.location ? (
            <p
              id="brief-location-error"
              className="mt-1.5 text-xs text-destructive"
            >
              {errors.location}
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="brief-description"
            className="block text-xs font-medium text-foreground"
          >
            {labels.descriptionLabel}
          </label>
          <textarea
            id="brief-description"
            name="description"
            rows={5}
            required
            value={form.description}
            onChange={updateField("description")}
            placeholder={labels.descriptionPlaceholder}
            aria-invalid={Boolean(errors.description)}
            aria-describedby={
              errors.description ? "brief-description-error" : undefined
            }
            className={inputClass(Boolean(errors.description))}
          />
          {errors.description ? (
            <p
              id="brief-description-error"
              className="mt-1.5 text-xs text-destructive"
            >
              {errors.description}
            </p>
          ) : null}
        </div>
      </div>

      <button
        type="submit"
        className="mt-8 inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-sm bg-primary px-8 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-88 sm:w-auto"
      >
        {labels.submitButton}
      </button>
    </form>
  );
}
