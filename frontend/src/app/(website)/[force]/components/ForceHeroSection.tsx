import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*                                    TYPES                                   */
/* -------------------------------------------------------------------------- */

export interface ForceHeroHighlight {
  label: string;
  detail: string;
}

export interface ForceHeroConfig {
  id: string;
  badgeText: string;
  titlePrimary: string;
  titleHighlight: string;
  description: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
  highlights: readonly ForceHeroHighlight[];
  image: {
    src: string;
    alt: string;
    objectPositionClass?: string;
    captionEyebrow: string;
    captionTitle: string;
    icon: LucideIcon;
  };
  scrollHref: string;
  scrollLabel?: string;
}

interface ForceHeroSectionProps {
  data: ForceHeroConfig;
}

/* -------------------------------------------------------------------------- */
/*                                 COMPONENT                                  */
/* -------------------------------------------------------------------------- */

export default function ForceHeroSection({ data }: ForceHeroSectionProps) {
  const Icon = data.image.icon;

  return (
    <section
      aria-labelledby={`${data.id}-hero-title`}
      className="bg-brand-navy relative isolate text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-35"
        style={{
          background:
            "radial-gradient(ellipse at 78% 35%, var(--brand-gold) 0%, transparent 42%)",
        }}
      />

      <div className="mx-auto grid min-h-[calc(100svh-4rem)] w-full max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 sm:py-16 md:gap-12 lg:grid-cols-12 lg:gap-14 lg:px-12 lg:py-20">
        {/* Content */}
        <div className="relative z-10 flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 backdrop-blur-sm">
            <span className="bg-brand-gold size-2 rounded-full" />
            <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-white/80 uppercase sm:text-xs">
              {data.badgeText}
            </span>
          </div>

          <h1
            id={`${data.id}-hero-title`}
            className="text-4xl leading-[1.06] font-black tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            {data.titlePrimary}
            <span className="text-brand-gold mt-2 block">
              {data.titleHighlight}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8 lg:text-lg">
            {data.description}
          </p>

          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href={data.primaryCta.href}
              className={cn(
                "group bg-brand-gold text-brand-navy inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 py-3 text-sm font-bold",
                "transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0",
              )}
            >
              {data.primaryCta.label}
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href={data.secondaryCta.href}
              className={cn(
                "inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white/90",
                "hover:border-brand-gold/70 hover:text-brand-gold transition-colors duration-300",
              )}
            >
              {data.secondaryCta.label}
            </Link>
          </div>

          <div className="mt-10 grid w-full max-w-lg grid-cols-3 gap-3 border-t border-white/15 pt-5 text-left">
            {data.highlights.map((item) => (
              <div key={item.label}>
                <p className="text-brand-gold font-mono text-[9px] font-bold tracking-[0.16em] sm:text-[10px]">
                  {item.label}
                </p>
                <p className="mt-1 text-[11px] leading-4 text-white/60 sm:text-xs">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Image */}
        <div className="relative mx-auto w-full max-w-[540px] lg:col-span-6 lg:ml-auto">
          <div
            aria-hidden="true"
            className="border-brand-gold/25 absolute -inset-2.5 rounded-[1.9rem] border sm:-inset-3"
          />
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] border border-white/15 bg-white/5 shadow-2xl sm:aspect-[5/6] lg:aspect-[4/5]">
            <Image
              src={data.image.src}
              alt={data.image.alt}
              fill
              priority
              sizes="(max-width: 768px) 92vw, (max-width: 1024px) 70vw, 46vw"
              className={cn(
                "object-cover",
                data.image.objectPositionClass ?? "object-[center_20%]",
              )}
            />
            <div className="from-brand-navy/80 via-brand-navy/10 absolute inset-0 bg-linear-to-t to-transparent" />
            <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between gap-4 sm:right-7 sm:bottom-7 sm:left-7">
              <div>
                <p className="text-brand-gold font-mono text-[9px] font-bold tracking-[0.22em] uppercase sm:text-[10px]">
                  {data.image.captionEyebrow}
                </p>
                <p className="mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl">
                  {data.image.captionTitle}
                </p>
              </div>
              <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/35 bg-white/10 text-white backdrop-blur-sm">
                <Icon className="size-5" />
              </span>
            </div>
          </div>
        </div>
      </div>

      <a
        href={data.scrollHref}
        aria-label="Scroll to next section"
        className="hover:text-brand-gold absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-white/50 transition-colors lg:flex"
      >
        <span className="font-mono text-[9px] tracking-[0.2em] uppercase">
          {data.scrollLabel ?? "Scroll the journey"}
        </span>
        <ArrowDown className="size-3.5 animate-bounce" />
      </a>
    </section>
  );
}
