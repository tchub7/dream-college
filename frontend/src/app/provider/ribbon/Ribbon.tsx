"use client";
import * as React from "react";
import Link from "next/link";
import { BellRing, ChevronRight, ExternalLink } from "lucide-react";

import { cn } from "@/lib/utils";
import RibbonWrapper from "./RibbonWrapper";

import ThemeToggle from "../theme/ThemeToggle";
import { RibbonMessage, RibbonMessages } from "./JobNotification";
import { JobNotifications } from "@/app/provider/ribbon/JobNotification";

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
        "from-nav-surface via-nav-surface to-nav-bar text-nav-foreground bg-linear-120 text-xs",
        "transition-all duration-300 ease-out starting:translate-x-4 starting:opacity-0",
        "focus-within:brightness-90 hover:brightness-90 active:brightness-90",
        isPressed && "brightness-100 saturate-125",
        className,
      )}
      role="region"
      aria-label="Announcement Ribbon"
    >
      <div className="relative flex h-full w-full items-center">
        <div className="bg-nav-bar relative z-20 -mr-3 flex h-full shrink-0 items-center justify-center rounded-r-2xl px-3 pr-4 shadow-[4px_0_12px_rgba(0,0,0,0.10)]">
          <BellRing
            size={16}
            className="text-accent hover:text-accent-hover active:text-accent-hover transition-colors"
          />
        </div>

        <RibbonWrapper>
          {[...RibbonMessages, ...RibbonMessages].map(
            (item: RibbonMessage, index: number) => {
              const isDuplicate = index >= RibbonMessages.length;

              return (
                <div
                  key={`${item.id}-${index}`}
                  aria-hidden={isDuplicate || undefined}
                  className="flex h-full shrink-0 items-center justify-center px-6 font-mono font-normal whitespace-nowrap select-none"
                >
                  <ChevronRight
                    size={15}
                    className="text-accent mr-1 shrink-0 rounded-full"
                  />
                  <span>{item.message}</span>
                  <Link
                    href={`/notifications?id=${item.id}`}
                    tabIndex={isDuplicate ? -1 : undefined}
                    className="bg-accent text-accent-foreground font-mona hover:bg-secondary-hover ml-1 flex items-center justify-center gap-1.5 rounded-2xl px-2 brightness-80 hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    link
                    <ExternalLink size={10} />
                  </Link>
                </div>
              );
            },
          )}
        </RibbonWrapper>

        <ThemeToggle className="scale-105" />
      </div>
    </header>
  );
}
