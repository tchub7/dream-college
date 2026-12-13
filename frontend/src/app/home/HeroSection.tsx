'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Award } from 'lucide-react';

import { cn } from '@/lib/utils';

// import { StatusDot } from '@/components/ui/StatusDot';
// import AvaterStack from '../achievements/AvaterStack';

export default function HeroSection(): React.JSX.Element {
  return (
    <section className=" relative flex w-full justify-center px-2 py-2">
      {/* Background Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-linear(circle_at_50%_10%,var(--accent),transparent_60%)] opacity-10"
      />
      <div className="relative top-30 z-10 mx-auto  max-w-10/12  2xl:top-40">
        {/* LEFT: TEXT CONTENT & ACTIONS */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <div
            className={cn(
              'mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 transition-all duration-300',
              'border-border/60 bg-primary/50 ring-ring ring-1 text-foreground text-xs font-semibold sm:text-sm',
            )}>
            {/* <StatusDot /> */}

            <span className="relative inline-flex size-2.5 shrink-0 items-center justify-center">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-green-600" />
            </span>
            <span className={cn('text-primary-foreground')}>
              Best results in Telangana
            </span>
          </div>

          <div className="relative w-full max-w-2xl">
            <h1 className="font-mona text-foreground text-[clamp(2rem,10vw,8rem)] leading-[clamp(2.5rem,8vw,7rem)] font-extrabold tracking-tight">
              <span className="block text-brand-blue-900 ">OUR ACADEMY </span>
              <span className="block">
                <span className="from-primary via-primary/90 to-primary/60 inline-block bg-linear-to-r bg-clip-text text-transparent">
                  CAPTURES YOUR
                </span>{' '}
                <span className={cn('text-amber-600')}>DREAM</span>
              </span>
            </h1>
          </div>

          <p className="text-muted-foreground mt-4 max-w-xl text-sm leading-relaxed sm:text-base md:text-lg">
            Join the premier academy for IIT, NEET, and Defence coaching.
            Experience expert guidance, top-tier study materials, and a proven
            track record.
          </p>

          <div className="mt-6 flex w-full items-center justify-center lg:justify-start"></div>

          <div className="mt-5 flex w-full justify-center gap-3.5 sm:w-auto sm:flex-row sm:items-center">
            {/* HTML invalid nesting fix: Link lone classes pettam, no button tag, UI 100% same */}
            <Link
              href="/auth/signup"
              className="group bg-primary text-primary-foreground shadow-primary/25 hover:bg-primary/90 hover:shadow-primary/30 flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 sm:text-base">
              <span>Enroll Now</span>
              <ArrowRight className="size-4.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            <Link
              href="/contact"
              className="border-border/80 bg-secondary/60 text-secondary-foreground hover:bg-secondary hover:border-primary/40 flex items-center justify-center rounded-xl border px-6 py-3.5 text-sm font-semibold backdrop-blur-sm transition-all duration-200 active:scale-[0.98] sm:text-base">
              View Courses
            </Link>
          </div>
        </div>

        {/* RIGHT: HERO IMAGE CONTAINER */}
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
