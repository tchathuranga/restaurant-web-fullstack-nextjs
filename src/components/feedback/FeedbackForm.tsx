"use client";

import { FormEvent, ReactNode, useEffect, useRef, useState } from "react";
import { CheckCircle2, ConciergeBell, Heart, MessageSquareWarning, UtensilsCrossed } from "lucide-react";
import StarRating from "@/components/feedback/StarRating";
import { useBranches } from "@/hooks/useBranches";
import { submitFeedback } from "@/services/feedbackService";
import {
  FEEDBACK_EXTRA_LOCATIONS,
  FEEDBACK_FOCUS_AREAS,
  FEEDBACK_LIMITS,
  FEEDBACK_TYPES,
  FeedbackSubmission,
} from "@/constants/feedback";

const EMPTY: FeedbackSubmission = {
  type: "",
  focusArea: "",
  branch: "",
  visitDate: "",
  rating: null,
  message: "",
  name: "",
  email: "",
  phone: "",
  wantsFollowUp: false,
  website: "",
};

type FieldKey = "type" | "focusArea" | "branch" | "message" | "name" | "email";
type Errors = Partial<Record<FieldKey, string>>;

// Checked in this order, so the first problem on screen is the one that gets focus
const REQUIRED: [FieldKey, string][] = [
  ["type", "Please choose Compliment or Complaint"],
  ["focusArea", "Please choose Food or Service"],
  ["branch", "Please choose a branch or location"],
  ["message", "Please tell us about your experience"],
  ["name", "Please enter your name"],
  ["email", "Please enter your email address"],
];

const ICONS: Record<string, ReactNode> = {
  Compliment: <Heart className="h-4 w-4" />,
  Complaint: <MessageSquareWarning className="h-4 w-4" />,
  Food: <UtensilsCrossed className="h-4 w-4" />,
  Service: <ConciergeBell className="h-4 w-4" />,
};

const HINTS: Record<string, string> = {
  Compliment: "Something we did well",
  Complaint: "Something we should fix",
  Food: "Dishes, taste, portions",
  Service: "Staff, speed, ambience",
};

// Today in the guest's own time zone, for the date picker's upper limit
function localToday(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60_000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}

const labelClass = "mb-2 block text-sm font-medium text-ink";
const optional = <span className="ml-1 text-xs font-normal text-ink-muted">(optional)</span>;

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-sm text-red-700">
      {message}
    </p>
  );
}

interface ChoiceGroupProps {
  name: FieldKey;
  legend: string;
  options: readonly string[];
  value: string;
  error?: string;
  disabled: boolean;
  onChange: (value: string) => void;
}

// Required single choice shown as two large tiles
function ChoiceGroup({ name, legend, options, value, error, disabled, onChange }: ChoiceGroupProps) {
  return (
    <fieldset aria-describedby={error ? `${name}-error` : undefined}>
      <legend className={labelClass}>
        {legend} <span className="text-saffron-deep">*</span>
      </legend>
      <div className="grid grid-cols-2 gap-3">
        {options.map((option) => {
          const selected = value === option;
          return (
            <label
              key={option}
              className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-3.5 transition-colors has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-gold sm:p-4 ${
                selected
                  ? "border-saffron-deep bg-cream text-maroon shadow-[0_8px_18px_rgba(194,65,12,0.14)]"
                  : "border-gold/45 bg-[#fffdf8] text-ink hover:border-gold hover:bg-cream/60"
              } ${disabled ? "pointer-events-none opacity-60" : ""}`}
            >
              <input
                type="radio"
                name={name}
                value={option}
                checked={selected}
                onChange={() => onChange(option)}
                disabled={disabled}
                className="sr-only"
              />
              <span
                className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full ${
                  selected ? "bg-saffron text-ivory" : "bg-cream text-saffron-deep"
                }`}
              >
                {ICONS[option]}
              </span>
              <span className="min-w-0">
                <span className="block font-semibold">{option}</span>
                <span className="block text-xs text-ink-muted sm:text-sm">{HINTS[option]}</span>
              </span>
            </label>
          );
        })}
      </div>
      <FieldError id={`${name}-error`} message={error} />
    </fieldset>
  );
}

export default function FeedbackForm() {
  const { branches } = useBranches();
  const [form, setForm] = useState<FeedbackSubmission>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [today, setToday] = useState<string>();
  const formRef = useRef<HTMLFormElement>(null);
  const thanksRef = useRef<HTMLDivElement>(null);

  useEffect(() => setToday(localToday()), []);

  useEffect(() => {
    if (submitted) thanksRef.current?.focus();
  }, [submitted]);

  const set = <K extends keyof FeedbackSubmission>(key: K, value: FeedbackSubmission[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key in errors) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = (): Errors => {
    const next: Errors = {};
    for (const [key, message] of REQUIRED) {
      if (!String(form[key]).trim()) next[key] = message;
    }
    if (!next.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address, like name@example.com";
    }
    return next;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitError("");

    const found = validate();
    setErrors(found);
    const first = REQUIRED.find(([key]) => found[key])?.[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setSubmitting(true);
    const result = await submitFeedback(form);
    setSubmitting(false);

    if (result.success) {
      setSubmitted(true);
      setForm(EMPTY);
    } else {
      setSubmitError(result.error || "We could not send your feedback. Please try again later.");
    }
  };

  if (submitted) {
    return (
      <div
        ref={thanksRef}
        tabIndex={-1}
        role="status"
        className="sv-card flex flex-col items-center px-6 py-12 text-center outline-none sm:px-10"
      >
        <span className="mb-5 grid h-16 w-16 place-items-center rounded-full bg-peacock text-ivory">
          <CheckCircle2 className="h-8 w-8" />
        </span>
        <h2 className="sv-heading mb-3 text-[clamp(1.6rem,3vw,2.1rem)]">Thank You for Your Feedback</h2>
        <p className="max-w-md leading-relaxed text-ink-muted">
          We appreciate you taking the time to share your experience with Sri Vihar. If you requested a follow-up, a member of
          our team will get back to you as soon as possible.
        </p>
        <button type="button" onClick={() => setSubmitted(false)} className="sv-btn-outline mt-8">
          Share more feedback
        </button>
      </div>
    );
  }

  const describedBy = (key: FieldKey) => (errors[key] ? `${key}-error` : undefined);
  const inputClass = (key?: FieldKey) =>
    `sv-input ${key && errors[key] ? "border-red-500! focus:shadow-[0_0_0_3px_rgba(185,28,28,0.15)]!" : ""}`;

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="sv-card space-y-8 p-5 sm:p-8">
      <p className="text-sm text-ink-muted">
        Fields marked <span className="text-saffron-deep">*</span> are required.
      </p>

      {/* About the visit */}
      <div className="space-y-6">
        <ChoiceGroup
          name="type"
          legend="Feedback type"
          options={FEEDBACK_TYPES}
          value={form.type}
          error={errors.type}
          disabled={submitting}
          onChange={(value) => set("type", value)}
        />

        <ChoiceGroup
          name="focusArea"
          legend="Focus area"
          options={FEEDBACK_FOCUS_AREAS}
          value={form.focusArea}
          error={errors.focusArea}
          disabled={submitting}
          onChange={(value) => set("focusArea", value)}
        />

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="branch" className={labelClass}>
              Branch / location <span className="text-saffron-deep">*</span>
            </label>
            <select
              id="branch"
              name="branch"
              value={form.branch}
              onChange={(e) => set("branch", e.target.value)}
              disabled={submitting}
              aria-invalid={!!errors.branch}
              aria-describedby={describedBy("branch")}
              className={`${inputClass("branch")} ${form.branch ? "" : "text-ink-muted"}`}
            >
              <option value="" disabled>
                Choose a branch
              </option>
              {branches.length > 0 && (
                <optgroup label="Branches">
                  {branches.map((branch) => (
                    <option key={branch._id ?? branch.name} value={branch.name}>
                      {branch.name}
                    </option>
                  ))}
                </optgroup>
              )}
              <optgroup label="Other">
                {FEEDBACK_EXTRA_LOCATIONS.map((location) => (
                  <option key={location} value={location}>
                    {location}
                  </option>
                ))}
              </optgroup>
            </select>
            <FieldError id="branch-error" message={errors.branch} />
          </div>

          <div>
            <label htmlFor="visitDate" className={labelClass}>
              Date of visit / order {optional}
            </label>
            <input
              id="visitDate"
              name="visitDate"
              type="date"
              max={today}
              value={form.visitDate}
              onChange={(e) => set("visitDate", e.target.value)}
              disabled={submitting}
              className={inputClass()}
            />
          </div>
        </div>

        <fieldset>
          <legend className={labelClass}>Overall rating {optional}</legend>
          <StarRating value={form.rating} onChange={(value) => set("rating", value)} disabled={submitting} />
        </fieldset>

        <div>
          <label htmlFor="message" className={labelClass}>
            Your feedback <span className="text-saffron-deep">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={6}
            maxLength={FEEDBACK_LIMITS.message}
            value={form.message}
            onChange={(e) => set("message", e.target.value)}
            disabled={submitting}
            placeholder="Tell us what stood out—whether it was a dish, a team member, wait time, or your overall experience..."
            aria-invalid={!!errors.message}
            aria-describedby={describedBy("message")}
            className={`${inputClass("message")} resize-y`}
          />
          <FieldError id="message-error" message={errors.message} />
        </div>
      </div>

      <div className="sv-gold-rule" />

      {/* Contact details */}
      <div className="space-y-6">
        <div>
          <h3 className="sv-heading text-xl">Your details</h3>
          <p className="mt-1 text-sm text-ink-muted">So we can thank you personally or follow up on a concern.</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className={labelClass}>
              Full name <span className="text-saffron-deep">*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              maxLength={FEEDBACK_LIMITS.name}
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              disabled={submitting}
              aria-invalid={!!errors.name}
              aria-describedby={describedBy("name")}
              className={inputClass("name")}
            />
            <FieldError id="name-error" message={errors.name} />
          </div>

          <div>
            <label htmlFor="email" className={labelClass}>
              Email address <span className="text-saffron-deep">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={FEEDBACK_LIMITS.email}
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
              disabled={submitting}
              aria-invalid={!!errors.email}
              aria-describedby={describedBy("email")}
              className={inputClass("email")}
            />
            <FieldError id="email-error" message={errors.email} />
          </div>

          <div>
            <label htmlFor="phone" className={labelClass}>
              Phone number {optional}
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              maxLength={FEEDBACK_LIMITS.phone}
              placeholder="+94 7X XXX XXXX"
              value={form.phone}
              onChange={(e) => set("phone", e.target.value)}
              disabled={submitting}
              className={inputClass()}
            />
          </div>
        </div>

        <label className="flex cursor-pointer items-start gap-3 text-ink">
          <input
            type="checkbox"
            name="wantsFollowUp"
            checked={form.wantsFollowUp}
            onChange={(e) => set("wantsFollowUp", e.target.checked)}
            disabled={submitting}
            className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-saffron"
          />
          <span>Please contact me regarding this feedback.</span>
        </label>

        {/* Left empty by people; bots that fill it are ignored by the server */}
        <div aria-hidden className="absolute left-[-9999px] h-px w-px overflow-hidden">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => set("website", e.target.value)}
          />
        </div>
      </div>

      {submitError && (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-center text-sm text-red-700">
          {submitError}
        </p>
      )}

      <button type="submit" disabled={submitting} className="sv-btn w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-10">
        {submitting ? "Sending..." : "Submit Feedback"}
      </button>
    </form>
  );
}
