"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Users, ShieldCheck, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

export interface ForceCategory {
  name: string;
  count: string | number;
}

export interface DefenceForceCardProps {
  id: string;
  forceName: string;
  logoUrl: string;
  description: string;
  totalStudents: string | number;
  categories: ForceCategory[];
  isActive?: boolean;
  jobLink?: string;
  isUserLoggedIn?: boolean;
  onSelect?: () => void;
}

const FORCE_STYLES: Record<
  string,
  {
    border: string;
    activeBorder: string;
    badge: string;
    cardBg: string;
    iconBg: string;
    iconText: string;
  }
> = {
  army: {
    border: "border-army",
    activeBorder: "border-army/60",
    badge: "bg-army-soft text-army-soft-foreground border-army-border",
    cardBg: "bg-army-soft/40 dark:bg-army-soft/30",
    iconBg: "bg-army text-army-foreground",
    iconText: "text-army",
  },
  navy: {
    border: "border-navy-wing",
    activeBorder: "border-navy-wing/60",
    badge:
      "bg-navy-wing-soft text-navy-wing-soft-foreground border-navy-wing-border",
    cardBg: "bg-navy-wing-soft/40 dark:bg-navy-wing-soft/30",
    iconBg: "bg-navy-wing text-navy-wing-foreground",
    iconText: "text-navy-wing",
  },
  airforce: {
    border: "border-airforce",
    activeBorder: "border-airforce/60",
    badge:
      "bg-airforce-soft text-airforce-soft-foreground border-airforce-border",
    cardBg: "bg-airforce-soft/40 dark:bg-airforce-soft/30",
    iconBg: "bg-airforce text-airforce-foreground",
    iconText: "text-airforce",
  },
};

export default function DefenceForceCard({
  id,
  forceName,
  logoUrl,
  description,
  totalStudents,
  categories,
  isActive = false,
  jobLink = "#",
  isUserLoggedIn = false,
  onSelect,
}: DefenceForceCardProps) {
  const [isMounted, setIsMounted] = useState<boolean>(false);

  const forceStyle = FORCE_STYLES[id] ?? {
    border: "border-primary",
    activeBorder: "border-primary/40",
    badge: "bg-primary-soft text-primary-soft-foreground border-primary-border",
    cardBg: "bg-card",
    iconBg: "bg-primary text-primary-foreground",
    iconText: "text-primary",
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <article
      onClick={() => onSelect?.()}
      className={cn(
        "text-card-foreground relative flex h-full w-full max-w-sm cursor-pointer flex-col overflow-hidden rounded-3xl transition-all duration-300 ease-out md:max-w-none lg:rounded-4xl",
        isActive
          ? `${forceStyle.cardBg} ${forceStyle.activeBorder} scale-100 border-2 shadow-xl md:-translate-y-2`
          : "bg-card border-border scale-100 border opacity-90 shadow-sm hover:opacity-100 hover:shadow-md md:scale-[0.95]",
      )}
    >
      {/* Top Section */}
      <div className="flex flex-col items-center px-5 pt-5 pb-4 text-center md:px-4 lg:px-6 lg:pt-6 lg:pb-5">
        <div
          className={cn(
            "bg-surface-subtle mb-3 flex size-16 items-center justify-center rounded-2xl border-2 p-2 transition-colors lg:size-20",
            forceStyle.border,
          )}
        >
          <div className="relative size-full">
            <Image
              src={logoUrl}
              alt={forceName}
              fill
              className="object-contain"
              sizes="(max-width: 1024px) 64px, 80px"
            />
          </div>
        </div>

        <span
          className={cn(
            "mb-2 rounded-full border px-2.5 py-0.5 text-[10px] font-bold tracking-widest uppercase",
            forceStyle.badge,
          )}
        >
          Defence Force
        </span>
        <h2 className="text-card-foreground mb-1.5 text-xl font-extrabold lg:mb-2 lg:text-2xl">
          {forceName}
        </h2>
        <p className="text-muted-foreground mx-auto max-w-60 text-xs leading-relaxed lg:text-sm">
          {description}
        </p>
      </div>

      {/* Middle Section: Total Students */}
      <div className="border-border bg-surface-subtle/60 mt-auto flex flex-col items-center justify-center border-t py-4 lg:py-5">
        <div className="mb-1 flex items-center justify-center gap-2">
          <div
            className={cn(
              "flex size-7 items-center justify-center rounded-full lg:size-8",
              forceStyle.iconBg,
            )}
          >
            <Users size={15} strokeWidth={2.5} />
          </div>
          <span className="text-card-foreground text-2xl font-black tracking-tight lg:text-3xl">
            {totalStudents}
          </span>
        </div>
        <span className="text-muted-foreground text-[10px] font-bold tracking-[0.15em] uppercase">
          Successful Students
        </span>
      </div>

      {/* Bottom Section: Categories Grid */}
      <div className="divide-border border-border grid grid-cols-2 divide-x border-t">
        {categories.map((category, index) => (
          <div
            key={index}
            className="flex flex-col items-center px-2 py-4 lg:py-5"
          >
            <ShieldCheck
              size={18}
              className={cn("mb-1.5 lg:mb-2 lg:size-5", forceStyle.iconText)}
              strokeWidth={2}
            />
            <span className="text-muted-foreground mb-0.5 text-[10px] font-bold uppercase lg:mb-1 lg:text-[11px]">
              {category.name}
            </span>
            <span className="text-foreground text-base font-extrabold md:text-lg lg:text-xl">
              {category.count}
            </span>
          </div>
        ))}
      </div>

      {/* Button Section with Hydration Fix */}
      <div
        className={cn(
          "bg-card grid overflow-hidden transition-all duration-300",
          isActive
            ? "border-border grid-rows-[1fr] border-t"
            : "grid-rows-[0fr]",
        )}
      >
        <div className="min-h-0">
          <div className="p-3.5 lg:p-4">
            {!isMounted ? (
              <div className="bg-muted h-10 w-full animate-pulse rounded-xl lg:h-11" />
            ) : (
              <Link
                href={isUserLoggedIn ? jobLink : "/auth/signup"}
                onClick={(e) => e.stopPropagation()}
                className="bg-primary text-primary-foreground hover:bg-primary-hover flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-transform hover:scale-[1.02] active:scale-95 lg:py-3"
              >
                {isUserLoggedIn ? "Go to Job Card" : "Login to View"}
                <ArrowRight size={16} strokeWidth={2.5} />
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
