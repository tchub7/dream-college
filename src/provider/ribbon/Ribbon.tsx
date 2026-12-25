"use client";

import * as React from "react";
import Link from "next/link";
import { BellRing, ChevronRight, ExternalLink } from "lucide-react";

import { cn } from "@/lib/utils";
import RibbonWrapper from "./RibbonWrapper";
import ThemeToggle from "../theme/ThemeToggle";
import { RibbonMessage, RibbonMessages } from "./JobNotification";

interface RibbonProps {
  className?: string;
}

export default function Ribbon({ className }: RibbonProps) {
  const [isPressed, setIsPressed] = React.useState(false);

  return (
    <header
      onPointerDown={() => setIsPressed(true)}
      onPointerUp={() => setIsPressed(false)}
      onPointerCancel={() => setIsPressed(false)}
      onPointerLeave={() => setIsPressed(false)}
      className={cn(
        "fixed inset-x-0 z-100 flex h-7 items-center overflow-hidden",
        "from-brand-navy-mid via-nav-bar to-brand-navy-deep text-nav-bar-foreground bg-linear-120 text-xs",
        "transition-all duration-300 ease-out starting:translate-x-4 starting:opacity-0",
        "focus-within:brightness-95 hover:brightness-95 active:brightness-95",
        isPressed && "brightness-100 saturate-125",
        className,
      )}
      role="region"
      aria-label="Announcement Ribbon"
    >
      <div className="relative flex h-full w-full items-center">
        {/* Left Bell Badge */}
        {/* <div className="bg-brand-navy-deep relative z-20 -mr-3 flex h-full shrink-0 items-center justify-center rounded-r-2xl px-3 pr-4 shadow-[4px_0_12px_rgba(0,0,0,0.20)]">
          {/* <BellRing
            size={15}
            className="text-accent hover:text-accent-hover transition-colors"
          /> */}
        {/* </div>
         */}

        <RibbonWrapper>
          {[...RibbonMessages, ...RibbonMessages].map(
            (item: RibbonMessage, index: number) => {
              const isDuplicate = index >= RibbonMessages.length;

              return (
                <div
                  key={`${item.id}-${index}`}
                  aria-hidden={isDuplicate || undefined}
                  className="font-mona flex h-full shrink-0 items-center justify-center px-6 font-normal tracking-wider whitespace-nowrap select-none"
                >
                  <ChevronRight
                    size={15}
                    className="mr-1.5 mb-0.5 shrink-0 rounded-full bg-red-500 text-white"
                  />
                  <span>{item.message}</span>
                  <Link
                    href={`/notifications?id=${item.id}`}
                    tabIndex={isDuplicate ? -1 : undefined}
                    className="text-success hover:text-success-soft-foreground active:text-success-soft-foreground ml-2 flex items-center justify-center gap-1 rounded-2xl px-1 py-0.5 font-medium transition-colors hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink size={12} className="mb-0.5 text-white" />
                    link here
                  </Link>
                </div>
              );
            },
          )}
        </RibbonWrapper>

        <ThemeToggle className="scale-95 px-2" />
      </div>
    </header>
  );
}
