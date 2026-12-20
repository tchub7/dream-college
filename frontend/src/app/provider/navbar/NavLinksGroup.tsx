"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { NavLinkItem } from "./nav.constants";

interface NavLinksGroupProps {
  links: readonly NavLinkItem[];
  pathname: string;
  rotateChevronOnActive?: boolean;
}

export function NavLinksGroup({
  links,
  pathname,
  rotateChevronOnActive = true,
}: NavLinksGroupProps) {
  return (
    <div className="relative z-20 hidden h-full flex-1 items-center justify-center gap-1.5 xl:flex">
      {links.map((link: NavLinkItem) => {
        const isActive: boolean = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "group flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[11px] font-bold tracking-wider whitespace-nowrap uppercase",
              "transition-all duration-200 ease-out outline-none",
              "focus-visible:ring-2 focus-visible:ring-blue-900 focus-visible:ring-offset-1",
              isActive
                ? // Active state: crisp Deep Blue pill matching the bottom bar
                  "bg-blue-900 text-white shadow-sm"
                : // Inactive state: high-contrast dark text with subtle hover pill
                  "text-blue-950/85 hover:bg-blue-900/10 hover:text-blue-950",
            )}
          >
            <span>{link.name}</span>
            <ChevronDown
              size={14}
              strokeWidth={2.25}
              className={cn(
                "transition-transform duration-200 ease-out",
                isActive
                  ? "text-white/90"
                  : "text-blue-950/60 group-hover:text-blue-950",
                rotateChevronOnActive && "group-hover:rotate-180",
              )}
            />
          </Link>
        );
      })}
    </div>
  );
}
                                                                                                                                                                                                                                                                                                                                                           