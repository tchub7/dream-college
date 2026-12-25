"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import AvatarStack from "@/provider/avater-stack/AvaterStack";

import campusImage from "../../../../public/dda-images/dream-campus.png";

export default function HeroSection() {
  return (
    <section
      className={cn(
        "relative flex min-h-svh w-full items-center justify-center",
        "overflow-x-clip pt-32 pb-8",
        "sm:pt-36",
        "lg:pt-36 lg:pb-14",
      )}
    >
      <div
        className={cn(
          "mx-auto grid w-11/12 max-w-[1680px]",
          "grid-cols-1 items-center gap-10",
          "lg:grid-cols-12 lg:gap-12",
          "xl:gap-16",
        )}
      >
        {/* LEFT SECTION */}
        <div
          className={cn(
            "z-10 flex w-full flex-col items-center text-center",
            "lg:col-span-6 lg:items-start lg:text-left",
          )}
        >
          {/* Badge */}
          <div
            className={cn(
              "mb-5 inline-flex items-center gap-2.5 rounded-full",
              "px-4 py-1.5 transition-all duration-300",
              "lg:mb-6",
              "bg-hero-badge border-hero-badge-border/70",
              "shadow-foreground shadow-xs",
            )}
          >
            <span className="relative inline-flex size-2.5 shrink-0 items-center justify-center">
              <span className="bg-success absolute inline-flex size-full animate-ping rounded-full opacity-75" />
              <span className="bg-success relative inline-flex size-2 rounded-full" />
            </span>

            <span
              className={cn(
                "text-hero-badge-foreground text-xs font-semibold tracking-wide",
                "sm:text-sm",
              )}
            >
              India&apos;s No. 1{" "}
              <span className="text-accent font-bold">Defence</span> Institute
            </span>
          </div>

          {/* Hero Heading */}
          <div
            className={cn(
              "relative w-full max-w-3xl select-none",
              "px-3 py-3 sm:px-5 lg:py-4",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "border-accent pointer-events-none absolute top-0 left-0",
                "size-5 border-t-2 border-l-2",
              )}
            />
            <span
              aria-hidden="true"
              className={cn(
                "border-primary/70 pointer-events-none absolute right-0 bottom-0",
                "size-5 border-r-2 border-b-2",
              )}
            />

            <h1
              className={cn(
                "font-mona text-[clamp(2.4rem,4.4vw,4.9rem)]",
                "leading-[1.04] font-black tracking-[-0.03em] uppercase",
              )}
            >
              <span className="text-hero-title block">OUR ACADEMY</span>

              <span
                className={cn(
                  "mt-1.5 flex flex-wrap items-center justify-center",
                  "gap-x-3 gap-y-2",
                  "lg:justify-start",
                )}
              >
                <span
                  className={cn(
                    "from-foreground via-foreground/90 to-primary",
                    "bg-linear-to-r bg-clip-text text-transparent",
                  )}
                >
                  CAPTURES YOUR
                </span>

                <span className="relative inline-block px-3 py-0.5 text-white">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-0 -skew-x-12 bg-linear-to-tr",
                      "from-blue-500 via-blue-500 to-blue-600",
                      "rounded-xs shadow-sm",
                    )}
                  />
                  <span className="relative font-black tracking-tight">
                    DREAM
                  </span>
                </span>
              </span>
            </h1>
          </div>

          {/* Description */}
          <p
            className={cn(
              "text-hero-description mt-4 max-w-2xl",
              "text-sm leading-relaxed",
              "sm:text-base",
              "lg:mt-5 lg:text-lg",
              "xl:text-xl",
            )}
          >
            Join the premier academy for IIT, NEET, and Defence coaching.
            Experience expert guidance, top-tier study materials, and a proven
            track record.
          </p>

          {/* Avatar Stack */}
          <div
            className={cn(
              "mt-5 flex w-full items-center justify-center",
              "lg:mt-6 lg:justify-start",
            )}
          >
            <AvatarStack />
          </div>

          {/* CTA Buttons */}
          <div
            className={cn(
              "mt-6 flex w-full flex-col justify-center gap-3.5",
              "sm:w-auto sm:flex-row sm:items-center",
              "lg:mt-7 lg:justify-start",
            )}
          >
            <Link
              href="/auth/signup"
              className={cn(
                "group bg-primary text-primary-foreground",
                "shadow-primary/25 hover:bg-primary-hover",
                "flex items-center justify-center gap-2 rounded-xl",
                "px-7 py-3.5 text-sm font-semibold shadow-lg",
                "transition-all duration-200",
                "hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0",
                "sm:text-base",
                "lg:px-8 lg:py-4 lg:text-lg",
              )}
            >
              <span>Enroll Now</span>
              <ArrowRight
                className={cn(
                  "size-5 transition-transform duration-200",
                  "group-hover:translate-x-1",
                )}
              />
            </Link>

            <Link
              href="/contact"
              className={cn(
                "border-accent/60 bg-cta-courses text-cta-courses-foreground",
                "hover:bg-cta-courses-hover hover:border-accent",
                "flex items-center justify-center rounded-xl border",
                "px-7 py-3.5 text-sm font-semibold",
                "transition-all duration-200 active:scale-[0.98]",
                "sm:text-base",
                "lg:px-8 lg:py-4 lg:text-lg",
              )}
            >
              View Courses
            </Link>
          </div>
        </div>

        {/* RIGHT SECTION: Campus Image */}
        <div
          className={cn(
            "flex w-full items-center justify-center",
            "lg:col-span-6 lg:justify-end",
          )}
        >
          <div
            className={cn(
              "bg-surface-subtle border-border relative w-full",
              "overflow-hidden rounded-2xl border p-2.5 shadow-xl",
            )}
          >
            <div
              className={cn(
                "relative aspect-4/3 w-full overflow-hidden rounded-xl",
                "sm:aspect-16/11",
                "lg:aspect-5/4 lg:max-h-[72vh]",
              )}
            >
              <Image
                src={campusImage}
                alt="Dream Defence Academy Campus"
                fill
                sizes="(max-width: 1024px) 92vw, 48vw"
                className={cn(
                  "object-cover object-center",
                  "transition-transform duration-500",
                  "hover:scale-[1.02]",
                )}
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
