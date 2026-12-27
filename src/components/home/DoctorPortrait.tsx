import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, StethoscopeIcon } from "lucide-react";
import portrait from "@/assets/images/dr-med-max-dienel-portrait.jpg";
import { Button } from "@/components/ui/button";
import { ABOUT_PATH } from "@/config/home";
import { localizedHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

interface DoctorPortraitProps {
  lang: Locale;
  doctor: Dictionary["home"]["doctor"];
  variant?: "intro" | "story";
}

export function DoctorPortrait({
  lang,
  doctor,
  variant = "intro",
}: DoctorPortraitProps) {
  const isStory = variant === "story";

  return (
    <section
      aria-labelledby={isStory ? "doctor-story-title" : "doctor-intro-title"}
      className="bg-night py-12 text-night-ink-2 lg:py-16"
    >
      <div className="container">
        <div className="grid items-center gap-10 rounded-3xl border border-night-line bg-night-raised p-6 shadow-panel sm:p-10 md:grid-cols-[minmax(0,14rem)_1fr] lg:grid-cols-[minmax(0,18rem)_1fr] lg:gap-14 lg:p-14">
          <div className="overflow-hidden rounded-2xl border border-night-line-strong bg-night">
            <Image
              src={portrait}
              alt={doctor.imageAlt}
              placeholder="blur"
              sizes="(min-width: 1024px) 288px, 224px"
              className="aspect-[866/1196] w-full object-cover"
            />
          </div>

          <div>
            {!isStory && (
              <p className="text-[length:var(--text-xs)] font-semibold tracking-[0.18em] text-gold uppercase">
                {doctor.kicker}
              </p>
            )}
            <h2
              id={isStory ? "doctor-story-title" : "doctor-intro-title"}
              className="mt-2 text-night-ink"
            >
              {isStory ? doctor.storyTitle : doctor.title}
            </h2>
            <p className="lead mt-5 max-w-[54ch] text-night-muted">
              {isStory ? doctor.storyLead : doctor.text}
            </p>

            {!isStory && (
              <ul
                aria-label={doctor.qualificationsLabel}
                className="mt-8 grid border-t border-night-line sm:grid-cols-2 sm:gap-x-8"
              >
                {doctor.qualifications.map((q) => (
                  <li
                    key={q}
                    className="flex items-center gap-3 border-b border-night-line py-3 text-night-ink-2"
                  >
                    <StethoscopeIcon
                      aria-hidden="true"
                      className="size-4 shrink-0 text-leaf"
                    />
                    <span className="font-medium">{q}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-8">
              <Button
                asChild
                size="lg"
                className="bg-leaf px-7 text-on-leaf hover:bg-leaf-strong"
              >
                <Link href={localizedHref(lang, ABOUT_PATH)}>
                  {isStory ? doctor.storyLink : doctor.link}
                  <ArrowRightIcon
                    aria-hidden="true"
                    className="size-4 transition-transform duration-200 group-hover/button:translate-x-0.5"
                  />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
