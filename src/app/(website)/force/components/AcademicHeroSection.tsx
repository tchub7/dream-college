import Image from "next/image";
import Link from "next/link";

import { ArrowUpRight, BookOpen, GraduationCap } from "lucide-react";

import { cn } from "@/lib/utils";
import type { AcademicHeroConfig } from "./ForceData";

interface AcademicHeroSectionProps {
  data: readonly AcademicHeroConfig[];
}

const ACADEMIC_STYLES = {
  medical: {
    badge: "border-rose-500/20 bg-rose-500/10 text-rose-600",
    accent: "bg-rose-600",
    hover: "group-hover:text-rose-600",
    button: "bg-rose-600 text-white hover:bg-rose-700",
    subject: "border-rose-500/15 bg-rose-500/5 text-rose-700",
  },

  engineering: {
    badge: "border-sky-500/20 bg-sky-500/10 text-sky-600",
    accent: "bg-sky-600",
    hover: "group-hover:text-sky-600",
    button: "bg-sky-600 text-white hover:bg-sky-700",
    subject: "border-sky-500/15 bg-sky-500/5 text-sky-700",
  },
} as const;

export default function AcademicHeroSection({
  data,
}: AcademicHeroSectionProps) {
  return (
    <section
      aria-label="Academic entrance preparation"
      className={cn(
        "relative isolate flex items-center overflow-hidden",
        "min-h-[calc(100svh-4rem)] bg-zinc-50",
        "py-8 sm:py-10 lg:py-12",
      )}
    >
      {/* Background Decoration */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-40 left-1/4 size-96 rounded-full bg-sky-500/5 blur-3xl" />

        <div className="absolute -right-40 bottom-0 size-96 rounded-full bg-rose-500/5 blur-3xl" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header */}

        <header className="mb-8 text-center lg:mb-9">
          <span className="bg-primary text-primary-foreground inline-flex items-center gap-2 rounded-full border border-zinc-200 px-4 py-2 text-[10px] font-bold tracking-[0.2em]">
            <GraduationCap className="bg-primary-soft text-primary-soft-foreground size-5 rounded-2xl p-0.5" />
            ACADEMIC EXCELLENCE
          </span>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl">
            Shape Your <span className="text-brand-red">Future.</span>
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-zinc-500 sm:text-base">
            Choose your ambition. Prepare with purpose.
          </p>
        </header>

        {/* Academic Cards */}

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
          {data.map((item) => {
            const styles = ACADEMIC_STYLES[item.accent];

            return (
              <article
                key={item.id}
                className={cn(
                  "group relative flex flex-col overflow-hidden",
                  "rounded-3xl border border-zinc-200",
                  "bg-white shadow-sm",
                  "transition-all duration-500",
                  "hover:-translate-y-1 hover:shadow-xl",
                )}
              >
                {/* Image */}

                <div className="lg:aspect-video] relative aspect-video overflow-hidden sm:aspect-16/8">
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 92vw, 45vw"
                    className={cn(
                      "object-cover object-center",
                      "transition-transform duration-700",
                      "group-hover:scale-105",
                    )}
                  />

                  {/* Image Gradient */}

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-linear-to-t from-black/75 via-black/10 to-transparent"
                  />

                  {/* Image Title */}

                  <div className="absolute right-5 bottom-5 left-5 sm:right-6 sm:bottom-6 sm:left-6">
                    <p className="text-[10px] font-semibold tracking-[0.2em] text-white/75 sm:text-xs">
                      DREAM DEFENCE ACADEMY
                    </p>

                    <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                      {item.subtitle}
                    </h2>
                  </div>
                </div>

                {/* Content */}

                <div className="flex flex-1 flex-col p-5 sm:p-7 lg:p-8">
                  {/* Badge */}

                  <div className="mb-4">
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full border",
                        "px-3 py-1.5",
                        "text-[10px] font-bold tracking-[0.15em]",
                        styles.badge,
                      )}
                    >
                      {item.badge}
                    </span>
                  </div>

                  {/* Heading */}

                  <div className="flex items-start gap-3">
                    <div
                      className={cn(
                        "mt-2 size-1.5 shrink-0 rounded-full",
                        styles.accent,
                      )}
                    />

                    <h3
                      className={cn(
                        "text-lg leading-snug font-bold",
                        "text-zinc-900 sm:text-xl lg:text-2xl",
                        "transition-colors duration-300",
                        styles.hover,
                      )}
                    >
                      {item.title}
                    </h3>
                  </div>

                  {/* Description */}

                  <p className="mt-3 text-sm leading-6 text-zinc-500">
                    {item.description}
                  </p>

                  {/* Subjects */}

                  <div className="mt-5">
                    <div className="mb-3 flex items-center gap-2 text-[10px] font-bold tracking-[0.15em] text-zinc-400">
                      <BookOpen className="size-3.5" />
                      CORE SUBJECTS
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {item.subjects.map((subject) => (
                        <span
                          key={subject}
                          className={cn(
                            "rounded-lg border px-3 py-2",
                            "text-xs font-semibold",
                            styles.subject,
                          )}
                        >
                          {subject}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}

                  <div className="mt-auto pt-6">
                    <Link
                      href={item.cta.href}
                      className={cn(
                        "group/button inline-flex w-full",
                        "items-center justify-center gap-3",
                        "rounded-xl px-5 py-3",
                        "text-sm font-bold",
                        "transition-all duration-300",
                        "active:scale-[0.98]",
                        styles.button,
                      )}
                    >
                      {item.cta.label}

                      <ArrowUpRight
                        className={cn(
                          "size-4 transition-transform duration-300",
                          "group-hover/button:translate-x-0.5",
                          "group-hover/button:-translate-y-0.5",
                        )}
                      />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
