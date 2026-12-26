"use client";
import Image from "next/image";
import Link from "next/link";
import {
  Anchor,
  ArrowDown,
  ArrowRight,
  Plane,
  ShieldCheck,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";

/* -------------------------------------------------------------------------- */
/*                                    TYPES                                   */
/* -------------------------------------------------------------------------- */

export interface ForceHeroHighlight {
  label: string;
  detail: string;
}

export interface ForceHeroConfig {
  id: string;
  layout?: "content-left" | "content-right";

  badgeText: string;
  titleStart?: string;
  titleHighlight: string;
  titleEnd?: string;
  description: string;

  ctaPrompt: string;

  primaryCta: {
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
    icon: "shield" | "anchor" | "plane";
  };

  scrollHref: string;
  scrollLabel?: string;
}

const FORCE_ICONS = {
  shield: ShieldCheck,
  anchor: Anchor,
  plane: Plane,
} as const;

interface ForceHeroSectionProps {
  data: ForceHeroConfig;
}

/* -------------------------------------------------------------------------- */
/*                                 COMPONENT                                  */
/* -------------------------------------------------------------------------- */

export default function ForceHeroSection({ data }: ForceHeroSectionProps) {
  const Icon = FORCE_ICONS[data.image.icon];
  const isContentRight = data.layout === "content-right";

  const ctaRef = useRef<HTMLDivElement>(null);
  const [isCtaVisible, setIsCtaVisible] = useState(false);

  useEffect(() => {
    const element = ctaRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsCtaVisible(entry.isIntersecting);
      },
      {
        threshold: 0.5,
      },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      aria-labelledby={`${data.id}-hero-title`}
      className={cn("relative isolate text-white")}
    >
      {/* Main Grid */}

      <div
        className={cn(
          "mx-auto grid min-h-[calc(100svh-4rem)] w-full max-w-7xl",
          "grid-cols-1 items-center gap-10",
          "px-5 py-8 sm:px-8 sm:py-16",
          "md:gap-12",
          "lg:grid-cols-12 lg:gap-14 lg:px-12 lg:py-20",
        )}
      >
        {/* ------------------------------------------------------------------ */}
        {/* CONTENT SECTION                                                    */}
        {/* ------------------------------------------------------------------ */}

        <div
          className={cn(
            "relative z-10 flex flex-col items-center text-center",
            "lg:col-span-6 lg:row-start-1",
            "lg:items-start lg:text-left",
            isContentRight && "lg:col-start-7",
          )}
        >
          {/* Badge */}

          {/*
          <div
            className={cn(
              "mb-6 inline-flex items-center gap-2.5 rounded-full",
              "border border-white/15 bg-white/5 px-4 py-1.5",
              "backdrop-blur-sm",
            )}
          >
            <span className={cn("size-2 rounded-full bg-brand-gold")} />

            <span
              className={cn(
                "font-mono text-[10px] font-semibold",
                "tracking-[0.2em] text-white/80 uppercase sm:text-xs",
              )}
            >
              {data.badgeText}
            </span>
          </div>
          */}

          {/* Heading */}

          <h1
            id={`${data.id}-hero-title`}
            className={cn(
              "text-3xl leading-[1.06] font-extrabold",
              "sm:text-5xl lg:text-6xl xl:text-7xl",
              "text-card-foreground",
            )}
          >
            {data.titleStart}

            <span className={cn("bg-red-500 px-1 text-white")}>
              {data.titleHighlight}
            </span>

            {data.titleEnd && (
              <span className={cn("text-brand-navy mt-2")}>
                {data.titleEnd}
              </span>
            )}
          </h1>

          {/* Description */}

          {/*
          <p
            className={cn(
              "mt-6 max-w-xl text-sm leading-7 text-white/75",
              "sm:text-base sm:leading-8 lg:text-lg",
            )}
          >
            {data.description}
          </p>
          */}

          {/* Animated CTA Container */}
          <div
            ref={ctaRef}
            className={cn(
              "mt-8 inline-flex w-full max-w-md items-center justify-between",
              "gap-1 rounded-full border border-white/20",
              "bg-white/5 p-1 pl-1",
              "backdrop-blur-sm",
              "sm:w-auto sm:min-w-90",
            )}
          >
            {/* Animated Text */}

            <p
              aria-label={data.ctaPrompt}
              className={cn(
                "min-w-0 flex-1 overflow-hidden",
                "text-xs font-medium tracking-wide text-white/85",
                "sm:text-sm",
              )}
            >
              <span aria-hidden="true">
                {Array.from(data.ctaPrompt).map((letter, index) => (
                  <span
                    key={`${letter}-${index}`}
                    className={cn("inline-block", isCtaVisible && "cta-letter")}
                    style={
                      isCtaVisible
                        ? {
                            animationDelay: `${index * 65}ms`,
                          }
                        : undefined
                    }
                  >
                    {letter === " " ? "\u00A0" : letter}
                  </span>
                ))}
              </span>
            </p>

            {/* Primary CTA */}

            <Link
              href={data.primaryCta.href}
              className={cn(
                "group inline-flex shrink-0 items-center justify-center",
                "bg-brand-gold gap-2 rounded-full",
                "text-brand-navy px-4 py-3 text-xs font-bold",
                "transition-all duration-300",
                "hover:bg-brand-gold-hover hover:shadow-lg",
                "active:scale-95 sm:px-5 sm:text-sm",
              )}
            >
              {data.primaryCta.label}

              <ArrowRight
                className={cn(
                  "size-4 transition-transform duration-300",
                  "group-hover:translate-x-1",
                )}
              />
            </Link>
          </div>

          {/* Highlights */}

          <div
            className={cn(
              "mt-6 grid w-full max-w-lg grid-cols-3 gap-3",
              "border-t border-white/15 pt-5 text-left",
            )}
          >
            {data.highlights.map((item) => (
              <div key={item.label}>
                <p
                  className={cn(
                    "text-brand-gold font-mono text-[9px] font-bold",
                    "tracking-[0.16em] sm:text-[10px]",
                  )}
                >
                  {item.label}
                </p>

                <p
                  className={cn(
                    "mt-1 text-[11px] leading-4 text-white/60",
                    "sm:text-xs",
                  )}
                >
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* IMAGE SECTION                                                      */}
        {/* ------------------------------------------------------------------ */}

        <div
          className={cn(
            "relative mx-auto w-full max-w-135",
            "lg:col-span-6 lg:row-start-1 lg:ml-auto",
            isContentRight && "lg:col-start-1 lg:ml-0",
          )}
        >
          {/* Decorative Border */}

          <div
            aria-hidden="true"
            className={cn(
              "absolute -inset-1.75 rounded-[1.8rem]",
              "border-brand-gold/25 border sm:-inset-3",
            )}
          />

          {/* Image Container */}

          <div
            className={cn(
              "relative aspect-4/5 w-full overflow-hidden",
              "rounded-3xl border border-white/15",
              "bg-white/5 shadow-2xl",
              "sm:aspect-5/6 lg:aspect-4/5",
            )}
          >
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

            {/* Image Gradient Overlay */}

            <div
              aria-hidden="true"
              className={cn(
                "absolute inset-0 bg-linear-to-t",
                "from-brand-navy/80 via-brand-navy/10 to-transparent",
              )}
            />

            {/* Image Caption */}

            <div
              className={cn(
                "absolute right-5 bottom-5 left-5",
                "flex items-end justify-between gap-4",
                "sm:right-7 sm:bottom-7 sm:left-7",
              )}
            >
              <div>
                <p
                  className={cn(
                    "text-brand-gold font-mono text-[9px] font-bold",
                    "tracking-[0.22em] uppercase sm:text-[10px]",
                  )}
                >
                  {data.image.captionEyebrow}
                </p>

                <p
                  className={cn(
                    "mt-1 text-xl font-bold tracking-tight text-white",
                    "sm:text-2xl",
                  )}
                >
                  {data.image.captionTitle}
                </p>
              </div>

              <span
                className={cn(
                  "grid size-11 shrink-0 place-items-center",
                  "rounded-full border border-white/35",
                  "bg-white/10 text-white backdrop-blur-sm",
                )}
              >
                <Icon className={cn("size-5")} />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* -------------------------------------------------------------------- */}
      {/* SCROLL INDICATOR                                                     */}
      {/* -------------------------------------------------------------------- */}

      <a
        href={data.scrollHref}
        aria-label="Scroll to next section"
        className={cn(
          "absolute bottom-5 left-1/2",
          "hidden -translate-x-1/2 items-center gap-2",
          "hover:text-brand-gold text-white/50 transition-colors",
          "lg:flex",
        )}
      >
        <span className={cn("font-mono text-[9px] tracking-[0.2em] uppercase")}>
          {data.scrollLabel ?? "Scroll the journey"}
        </span>

        <ArrowDown className={cn("size-3.5 animate-bounce")} />
      </a>
    </section>
  );
}
