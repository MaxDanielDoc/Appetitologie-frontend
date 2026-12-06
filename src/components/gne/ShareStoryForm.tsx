"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { CircleAlertIcon, CircleCheckIcon, FileTextIcon, ImageIcon, InfoIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { ShareFormContent } from "@/content/gne/types";

interface ShareStoryFormProps {
  content: ShareFormContent;
  privacyHref: string;
}

type Purpose = "assessment" | "publish" | "both";
type FieldKey = "name" | "email" | "story" | "photos" | "privacy" | "publication";
type Errors = Partial<Record<FieldKey, string>>;

const MAX_PHOTOS = 12;
const MAX_BYTES = 10 * 1024 * 1024;
const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MIN_STORY = 40;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Share-your-family-story form (requirement 3.3). Front end only, at the
 * owner's request: it validates everything a real submission needs, but
 * sends nothing until the backend endpoint exists; the inactive state is
 * said up front and again on completion. Errors are listed in a summary
 * that takes focus, and each field names its own error (WCAG 3.3.1).
 */
export function ShareStoryForm({ content: c, privacyHref }: ShareStoryFormProps) {
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [photoCount, setPhotoCount] = useState(0);
  const [purpose, setPurpose] = useState<Purpose>("assessment");
  const [done, setDone] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const needsPublication = purpose !== "assessment";
  const fid = (k: string) => `${id}-${k}`;

  function validate(form: HTMLFormElement): Errors {
    const data = new FormData(form);
    const next: Errors = {};
    if (!String(data.get("name") ?? "").trim()) next.name = c.errors.name;
    if (!EMAIL.test(String(data.get("email") ?? "").trim())) next.email = c.errors.email;
    if (String(data.get("story") ?? "").trim().length < MIN_STORY) next.story = c.errors.story;
    const files = data.getAll("photos").filter((f): f is File => f instanceof File && f.size > 0);
    if (files.length > MAX_PHOTOS) next.photos = c.errors.photosCount;
    else if (files.some((f) => !PHOTO_TYPES.includes(f.type))) next.photos = c.errors.photosType;
    else if (files.some((f) => f.size > MAX_BYTES)) next.photos = c.errors.photosSize;
    if (!data.get("privacy")) next.privacy = c.errors.privacy;
    if (needsPublication && !data.get("publication")) next.publication = c.errors.publication;
    return next;
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = validate(event.currentTarget);
    setErrors(next);
    if (Object.keys(next).length > 0) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    // No endpoint yet (backend to follow): nothing is transmitted.
    setDone(true);
    requestAnimationFrame(() => doneRef.current?.focus());
  }

  function reset() {
    formRef.current?.reset();
    setErrors({});
    setPhotoCount(0);
    setPurpose("assessment");
    setDone(false);
  }

  const errorIds = (k: FieldKey, hint?: string) =>
    [hint, errors[k] ? fid(`${k}-error`) : undefined].filter(Boolean).join(" ") || undefined;

  const input =
    "mt-2 block w-full rounded-md border border-ink-3/60 bg-paper-raised px-3.5 py-3 text-ink transition-[border-color] placeholder:text-ink-3 hover:border-tide-600 aria-invalid:border-error";
  const label = "block font-semibold text-ink";
  const hint = "mt-1 block text-[length:var(--text-sm)] text-ink-3";
  const error = (k: FieldKey) =>
    errors[k] ? (
      <p id={fid(`${k}-error`)} className="mt-2 flex items-start gap-2 text-[length:var(--text-sm)] font-semibold text-error">
        <CircleAlertIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
        {errors[k]}
      </p>
    ) : null;

  if (done) {
    return (
      <div
        ref={doneRef}
        tabIndex={-1}
        role="status"
        className="rounded-panel border border-tide-200 bg-paper-raised p-6 sm:p-10"
      >
        <CircleCheckIcon aria-hidden="true" className="size-8 text-success" />
        <h3 className="mt-4 text-tide-900">{c.done.title}</h3>
        <p className="mt-3 text-ink-2">{c.done.text}</p>
        <Button type="button" variant="outline" className="mt-6" onClick={reset}>
          {c.done.reset}
        </Button>
      </div>
    );
  }

  const errorList = Object.entries(errors) as [FieldKey, string][];

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="rounded-panel border border-tide-200 bg-paper-raised p-6 sm:p-10">
      <p className="flex items-start gap-3 rounded-md bg-tide-50 p-4 text-[length:var(--text-sm)] text-tide-900">
        <InfoIcon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-tide-600" />
        {c.inactive}
      </p>

      {errorList.length > 0 ? (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="mt-6 rounded-md border border-error/40 bg-paper p-4 text-[length:var(--text-sm)]"
        >
          <p className="font-semibold text-error">{c.errors.summary}</p>
          <ul className="mt-2 list-disc pl-5 text-ink">
            {errorList.map(([k, msg]) => (
              <li key={k}>
                <a href={`#${fid(k)}`} className="underline underline-offset-4">
                  {msg}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-8 grid gap-6 md:grid-cols-2 md:gap-x-[var(--gap-columns)]">
        <div>
          <label htmlFor={fid("name")} className={label}>
            {c.fields.name} <span className="font-normal text-ink-3">({c.required})</span>
          </label>
          <input
            id={fid("name")}
            name="name"
            autoComplete="name"
            required
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errorIds("name")}
            className={input}
          />
          {error("name")}
        </div>
        <div>
          <label htmlFor={fid("email")} className={label}>
            {c.fields.email} <span className="font-normal text-ink-3">({c.required})</span>
          </label>
          <span id={fid("email-hint")} className={hint}>
            {c.fields.emailHint}
          </span>
          <input
            id={fid("email")}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errorIds("email", fid("email-hint"))}
            className={input}
          />
          {error("email")}
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor={fid("generations")} className={label}>
          {c.fields.generations}
        </label>
        <span id={fid("generations-hint")} className={hint}>
          {c.fields.generationsHint}
        </span>
        <input id={fid("generations")} name="generations" aria-describedby={fid("generations-hint")} className={input} />
      </div>

      <div className="mt-6">
        <label htmlFor={fid("story")} className={label}>
          {c.fields.story} <span className="font-normal text-ink-3">({c.required})</span>
        </label>
        <span id={fid("story-hint")} className={hint}>
          {c.fields.storyHint}
        </span>
        <textarea
          id={fid("story")}
          name="story"
          rows={6}
          required
          minLength={MIN_STORY}
          aria-invalid={errors.story ? true : undefined}
          aria-describedby={errorIds("story", fid("story-hint"))}
          className={cn(input, "resize-y")}
        />
        {error("story")}
      </div>

      <div className="mt-6">
        <label htmlFor={fid("photos")} className={label}>
          {c.fields.photos}
        </label>
        <span id={fid("photos-hint")} className={hint}>
          {c.fields.photosHint}
        </span>
        <div className="relative mt-2 flex items-center gap-3 rounded-md border border-dashed border-tide-300 bg-tide-50/60 p-4 transition-colors focus-within:border-tide-600 hover:border-tide-600">
          <ImageIcon aria-hidden="true" className="size-6 shrink-0 text-tide-600" />
          <input
            id={fid("photos")}
            name="photos"
            type="file"
            accept={PHOTO_TYPES.join(",")}
            multiple
            aria-invalid={errors.photos ? true : undefined}
            aria-describedby={errorIds("photos", fid("photos-hint"))}
            onChange={(e) => setPhotoCount(e.currentTarget.files?.length ?? 0)}
            className="block w-full min-w-0 text-[length:var(--text-sm)] text-ink-2 file:mr-4 file:rounded-pill file:border-0 file:bg-tide-600 file:px-4 file:py-2 file:font-semibold file:text-paper hover:file:bg-tide-800"
          />
        </div>
        {photoCount > 0 ? (
          <p className="mt-2 text-[length:var(--text-sm)] text-tide-800" aria-live="polite">
            {photoCount === 1 ? c.selectedOne : c.selectedMany.replace("{count}", String(photoCount))}
          </p>
        ) : null}
        {error("photos")}
      </div>

      <fieldset className="mt-8">
        <legend className={label}>{c.fields.purpose}</legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {(
            [
              ["assessment", c.fields.purposeAssessment],
              ["publish", c.fields.purposePublish],
              ["both", c.fields.purposeBoth],
            ] as const
          ).map(([value, text]) => (
            <label
              key={value}
              className="flex min-h-11 cursor-pointer items-start gap-3 rounded-md border border-rule bg-paper p-3 text-ink transition-colors hover:border-tide-600 has-checked:border-tide-600 has-checked:bg-tide-50"
            >
              <input
                type="radio"
                name="purpose"
                value={value}
                checked={purpose === value}
                onChange={() => setPurpose(value)}
                className="mt-1 size-4 shrink-0 accent-tide-600"
              />
              {text}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-8 grid gap-4 border-t border-rule pt-6">
        <div>
          <label className="flex items-start gap-3 text-ink">
            <input
              id={fid("privacy")}
              type="checkbox"
              name="privacy"
              required
              aria-invalid={errors.privacy ? true : undefined}
              aria-describedby={errorIds("privacy")}
              className="mt-1 size-4 shrink-0 accent-tide-600"
            />
            <span>
              {c.consent.privacy}{" "}
              <Link href={privacyHref} className="font-semibold text-tide-800 underline underline-offset-4">
                {c.consent.privacyLink}
              </Link>
            </span>
          </label>
          {error("privacy")}
        </div>

        {needsPublication ? (
          <div>
            <label className="flex items-start gap-3 text-ink">
              <input
                id={fid("publication")}
                type="checkbox"
                name="publication"
                required
                aria-invalid={errors.publication ? true : undefined}
                aria-describedby={errorIds("publication", fid("publication-hint"))}
                className="mt-1 size-4 shrink-0 accent-tide-600"
              />
              <span>
                {c.consent.publication}
                <span id={fid("publication-hint")} className={hint}>
                  {c.consent.publicationHint}
                </span>
              </span>
            </label>
            {error("publication")}
            <p className="mt-3 flex items-start gap-2 text-[length:var(--text-sm)] text-ink-3">
              <FileTextIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-tide-600" />
              <span>
                <span className="font-semibold text-ink-2">{c.consent.pdf}: </span>
                {c.consent.pdfPending}
              </span>
            </p>
          </div>
        ) : null}
      </div>

      <Button type="submit" size="lg" className="mt-8">
        {c.submit}
      </Button>
    </form>
  );
}
