"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award } from "lucide-react";

import { cn } from "@/lib/utils";
import AvatarStack from "../provider/avater-stack/AvaterStack";

// import { StatusDot } from '@/components/ui/StatusDot';
// import AvaterStack from '../achievements/AvaterStack';

export default function HeroSection(): React.JSX.Element {
  return (
    <section className="relative flex w-full justify-center">
      {/* Background Ambient Glow */}

      <div className={cn("relative top-20 grid gap-6 md:grid-cols-2 md:py-5")}>
        {/* left section */}
        <section className="z-10 mx-auto max-w-10/12">
          {/* LEFT: TEXT CONTENT & ACTIONS */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <div
              className={cn(
                "mb-10 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 transition-all duration-300",
                "border-border/60 bg-primary/50 ring-ring text-foreground text-xs font-semibold ring-1 sm:text-sm",
              )}
            >
              {/* <StatusDot /> */}

              <span className="relative inline-flex size-2.5 shrink-0 items-center justify-center">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-green-600" />
              </span>
              <span className={cn("text-primary-foreground")}>
                Best results in Telangana
              </span>
            </div>

            {/* Hero */}
            <div className="relative w-full max-w-3xl px-5 py-4 select-none sm:px-7">
              {/* Top-Left & Bottom-Right Tactical Corner Brackets */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 size-5 border-t-2 border-l-2 border-amber-500/80"
              />
              <span
                aria-hidden="true"
                className="border-primary/70 dark:border-brand-blue-300/70 pointer-events-none absolute right-0 bottom-0 size-5 border-r-2 border-b-2"
              />
              {/* Hero heading starts here */}
              <h1 className="font-mona text-[clamp(2.1rem,4.8vw,4.6rem)] leading-[1.03] font-black tracking-[-0.035em] uppercase">
                <span className="text-brand-blue-900 dark:text-brand-blue-100 block">
                  OUR ACADEMY
                </span>

                <span className="mt-1.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 lg:items-baseline lg:justify-start">
                  <span className="from-foreground via-foreground/85 to-primary dark:to-brand-blue-300 bg-linear-to-r bg-clip-text text-transparent dark:from-white dark:via-white/90">
                    CAPTURES YOUR
                  </span>

                  <span
                    className={cn(
                      "relative inline-block px-2 py-0.5 text-white",
                    )}
                  >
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
            {/*  */}
            <p className="text-muted-foreground mt-4 max-w-xl text-sm leading-relaxed sm:text-base md:text-lg">
              Join the premier academy for IIT, NEET, and Defence coaching.
              Experience expert guidance, top-tier study materials, and a proven
              track record.
            </p>

            <div className="mt-6 flex w-full items-center justify-center lg:justify-start">
              <AvatarStack />
            </div>

            <div className="mt-5 flex w-full justify-center gap-3.5 sm:w-auto sm:flex-row sm:items-center">
              {/* HTML invalid nesting fix: Link lone classes pettam, no button tag, UI 100% same */}
              <Link
                href="/auth/signup"
                className="group bg-primary text-primary-foreground shadow-primary/25 hover:bg-primary/90 hover:shadow-primary/30 flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 sm:text-base"
              >
                <span>Enroll Now</span>
                <ArrowRight className="size-4.5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/contact"
                className="border-border/80 bg-secondary/60 text-secondary-foreground hover:bg-secondary hover:border-primary/40 flex items-center justify-center rounded-xl border px-6 py-3.5 text-sm font-semibold backdrop-blur-sm transition-all duration-200 active:scale-[0.98] sm:text-base"
              >
                View Courses
              </Link>
            </div>
          </div>

          {/* RIGHT: HERO IMAGE CONTAINER */}
        </section>

        {/* Right section */}
        <section
          className={cn(
            "hidden items-center justify-center rounded-2xl p-5 md:flex",
          )}
        >
          <div className={cn("rounded-sm bg-gray-200 p-2")}>
            <div className={cn("hidden md:flex")}>
              <Image
                src="/dda-images/poster-1.png"
                alt="poster-1"
                width={500}
                height={10}
              />
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}

<div className="relative mx-auto flex h-full w-full max-w-md items-center justify-center py-5 sm:max-w-lg lg:max-w-none">
  <div className="border-border/40 bg-card/40 relative aspect-4/4 w-full overflow-hidden rounded-3xl border shadow-2xl backdrop-blur-sm md:aspect-video lg:aspect-12/9">
    {/* <Image
                src="/images/campus-image.png"
                alt="collage photo"
                fill
                loading="eager"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 70vw, 40vw"
                className="object-cover"
              /> */}
  </div>
</div>;
