"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Users, ShieldCheck, ArrowRight, Share2, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

export interface ForceCategory {
  name: string;
  count: string | number;
}

export interface DefenceForceCardProps {
  id: string; // URL param kosam id prop kavali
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
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const pathname = usePathname(); // Current route path thechukovadaniki

  useEffect(() => {
    // 0 milliseconds tho setTimeout vaadi state update ni defer chestunnam
    const timer = setTimeout(() => {
      setIsMounted(true);
    }, 0);

    // Component unmount ayinappudu timer ni clear cheyadam best practice
    return () => clearTimeout(timer);
  }, []);

  // Share icon click chesinappudu URL copy chese function
  const handleShare = async () => {
    try {
      // Full URL form chestunnam: e.g., https://meesite.com/milestones?tab=army
      const shareUrl = `${window.location.origin}${pathname}?tab=${id}`;
      await navigator.clipboard.writeText(shareUrl);
      setIsCopied(true);

      // 2 seconds tharuvatha malli normal share icon chupistundi
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy link", err);
    }
  };

  const handleClick = () => {
    if (!isActive && onSelect) {
      onSelect();
    }
  };
  const handleCardKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (!isActive && onSelect && (e.key === "enter" || e.key === "")) {
      e.preventDefault();
      onSelect();
    }
  };

  return (
    <article
      onClick={() => onSelect?.()}
      className={cn(
        "bg-background text-foreground relative flex h-full w-full flex-col overflow-hidden rounded-4xl transition-all duration-300 ease-in-out",
        isActive
          ? "border-background scale-100 border-2 shadow-xl md:scale-100"
          : "border-border scale-90 border shadow-sm hover:shadow-md",
      )}
    >
      {/* Top Section */}
      <div className="flex flex-col items-center px-6 pt-6 pb-6 text-center">
        <div className="border-primary bg-card mb-3 flex size-20 items-center justify-center rounded-2xl border-[1.5px] p-2">
          <div className="relative size-full">
            <Image
              src={logoUrl}
              alt={forceName}
              fill
              className="object-contain"
              sizes="80px"
            />
          </div>
        </div>

        <span className="mb-1 text-xs font-bold tracking-widest text-amber-500 uppercase">
          Defence Force
        </span>
        <h2 className="text-card-foreground mb-2 text-2xl font-extrabold md:text-2xl">
          {forceName}
        </h2>
        <p className="mx-auto max-w-60 text-xs leading-relaxed text-gray-500 md:text-sm">
          {description}
        </p>
      </div>

      {/* Middle Section: Total Students */}
      <div className="border-border bg-card mt-auto flex flex-col items-center justify-center border-t py-5">
        <div className="mb-1 flex items-center justify-center gap-2">
          <div className="text-success-foreground bg-success flex size-8 items-center justify-center rounded-full">
            <Users size={16} strokeWidth={2.5} />
          </div>
          <span className="text-card-foreground text-2xl font-black tracking-tight md:text-3xl">
            {totalStudents}
          </span>
        </div>
        <span className="text-[10px] font-bold tracking-[0.15em] text-gray-400 uppercase">
          Successful Students
        </span>
      </div>

      {/* Bottom Section: Categories Grid */}
      <div className="grid grid-cols-2 divide-x divide-gray-100 border-t border-gray-100">
        {categories.map((category, index) => (
          <div key={index} className="flex flex-col items-center py-5">
            <ShieldCheck
              size={20}
              className="mb-2 text-emerald-500"
              strokeWidth={2}
            />
            <span className="text-card-2-foreground mb-1 text-[11px] font-bold uppercase">
              {category.name}
            </span>
            <span className="text-foreground text-lg font-extrabold md:text-xl">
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
            ? "grid-rows-[1fr] border-t border-gray-200"
            : "grid-rows-[0fr]",
        )}
      >
        <div className="min-h-0">
          <div className="p-4">
            {!isMounted ? (
              <div className="h-11 w-full animate-pulse rounded-xl bg-gray-200" />
            ) : (
              <Link
                href={isUserLoggedIn ? jobLink : "/auth/signup"}
                onClick={(e) => e.stopPropagation()}
                className="bg-primary text-primary-foreground flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-transform hover:scale-[1.02] active:scale-95"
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
