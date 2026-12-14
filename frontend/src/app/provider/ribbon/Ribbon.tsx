import * as React from "react";

import { cn } from "@/lib/utils";
import { Bell, BellRing, ChevronRight, ExternalLink } from "lucide-react";
import RibbonWrapper from "./RibbonWrapper";
import Link from "next/link";
import { RibbonMessage, RibbonMessages } from "./JobNotification";
import ThemeToggle from "../theme/ThemeToggle";

interface RibbonProps {
  className?: string;
}
export default function Ribbon({ className }: RibbonProps) {
  return (
    <header
      className={cn(
        "fixed",
        // cyan and sky colors not from css file  from-sky-800  via-cyan-800  to-blue-800
        "text-brand-blue-50 inset-x-0 z-100 flex h-7 items-center overflow-hidden bg-linear-to-r from-sky-800 via-blue-700 to-blue-800 text-xs",
        className,
      )}
      role="region"
      aria-label="Announcement Ribbon"
    >
      <div className="flex h-full w-full items-center">
        <div
          className={cn(
            "flex h-full items-center rounded-r-2xl bg-yellow-600 p-0.5 pr-1",
          )}
        >
          <BellRing size={20} className={cn("p-0.75 text-yellow-100")} />
        </div>
        <RibbonWrapper>
          {/* Duplicate set for seamless looping - hidden from screen readers */}
          {[...RibbonMessages, ...RibbonMessages].map(
            (item: RibbonMessage, index: number) => (
              <div
                key={`duplicate-${index}-${index}`}
                aria-hidden="true"
                className="flex h-full shrink-0 justify-center px-6 font-mono font-normal whitespace-nowrap select-none"
              >
                <ChevronRight
                  size={15}
                  className={cn("bg-tertiary mr-2 rounded-full")}
                />
                <span>{item.message}</span>
                <Link
                  href={`/notifications?id=${item.id}`}
                  className="bg-card text-card-foreground font-mona ml-3 flex items-center justify-center gap-1.5 rounded-2xl px-2 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {" "}
                  link
                  <ExternalLink size={10} />
                </Link>
              </div>
            ),
          )}
        </RibbonWrapper>
        <ThemeToggle className={cn("zoom-105")} />
      </div>
    </header>
  );
}
