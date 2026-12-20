"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import AvatarStack from "@/app/provider/avater-stack/AvaterStack";

// import { StatusDot } from '@/components/ui/StatusDot';
// import AvaterStack from '../achievements/AvaterStack';

export default function HeroSection() {
  return (
    <section className="relative flex min-h-screen w-full items-center justify-evenly pt-32 pb-8 lg:pt-30">
      <div className="relative grid w-11/12 max-w-11/12 grid-cols-1 items-center gap-6 lg:grid-cols-2 lg:gap-20">
        {/* LEFT SECTION */}
        <section className="z-10 mx-auto w-full max-w-xl place-self-center lg:max-w-none">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            {/* Badge: reduced bottom margin */}
            <div
              className={cn(
                "mb-4 inline-flex items-center gap-2.5 rounded-full border px-4 py-1.5 shadow-md transition-all duration-300 lg:mb-5",
                "bg-nav-surface border-amber-400/70 ring-1 ring-amber-400/20",
              )}
            >
              {/* Live Pulsing Green Status Dot */}
              <span className="relative inline-flex size-2.5 shrink-0 items-center justify-center">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-green-500" />
              </span>

              {/* Badge Text */}
              <span className="text-xs font-semibold tracking-wide text-white sm:text-sm">
                India&apos;s No. 1{" "}
                <span className="font-bold text-amber-300">Defence</span>{" "}
                Institute
              </span>
            </div>

            {/* Hero Heading: tighter clamp so it stays 3 lines max on laptops */}
            <div className="relative w-full max-w-2xl px-2 py-2.5 select-none sm:px-5">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 size-4 border-t-2 border-l-2 border-amber-500/80"
              />
              <span
                aria-hidden="true"
                className="border-primary/70 dark:border-brand-blue-300/70 pointer-events-none absolute right-0 bottom-0 size-4 border-r-2 border-b-2"
              />

              <h1 className="font-mona text-[clamp(2rem,3.6vw,3.8rem)] leading-[1.05] font-black tracking-[-0.03em] uppercase">
                <span className="text-brand-blue-900 dark:text-brand-blue-100 block">
                  OUR ACADEMY
                </span>

                <span className="mt-1 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 lg:items-baseline lg:justify-start">
                  <span className="from-foreground via-foreground/85 to-primary dark:to-brand-blue-300 bg-linear-to-r bg-clip-text text-transparent dark:from-white dark:via-white/90">
                    CAPTURES YOUR
                  </span>

                  <span className="relative inline-block px-2 py-0.5 text-white">
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 -skew-x-12 rounded-xs bg-linear-to-r from-blue-700 via-blue-600 to-sky-500 shadow-sm"
                    />
                    <span className="relative font-black tracking-tight">
                      DREAM
                    </span>
                  </span>
                </span>
              </h1>
            </div>

            {/* Description */}
            <p className="text-muted-foreground mt-3 max-w-xl text-sm leading-relaxed sm:text-base">
              Join the premier academy for IIT, NEET, and Defence coaching.
              Experience expert guidance, top-tier study materials, and a proven
              track record.
            </p>

            {/* Avatar Stack */}
            <div className="mt-4 flex w-full items-center justify-center lg:justify-start">
              <AvatarStack />
            </div>

            {/* CTA Buttons */}
            <div className="mt-5 flex w-full justify-center gap-3.5 sm:w-auto sm:flex-row sm:items-center">
              <Link
                href="/auth/signup"
                className="group bg-primary text-primary-foreground shadow-primary/25 hover:bg-primary/90 hover:shadow-primary/30 flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 sm:text-base"
              >
                <span>Enroll Now</span>
                <ArrowRight className="size-4.5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/contact"
                className="border-accent/50 bg-cta-courses text-cta-courses-foreground hover:bg-cta-courses-hover hover:border-accent flex items-center justify-center rounded-xl border px-5 py-3 text-sm font-semibold backdrop-blur-sm transition-all duration-200 active:scale-[0.98] sm:text-base"
              >
                View Courses
              </Link>
            </div>
          </div>
        </section>

        {/* RIGHT SECTION */}
        <section className="flex items-center justify-center rounded-2xl">
          <div className="w-full max-w-lg rounded-sm bg-gray-200 p-2 lg:max-w-full">
            <Image
              src="/dda-images/dream-campus.png"
              loading="eager"
              alt="poster-1"
              width={500}
              height={600}
              className="h-auto max-h-[62vh] w-full rounded-xs object-cover"
              priority
            />
          </div>
        </section>
      </div>
    </section>
  );
}
