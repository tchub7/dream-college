"use client";

import Link from "next/link";

import { cn } from "@/lib/utils";
import type { NavLinkItem } from "./nav.constants";

interface NavLinksGroupProps {
  links: readonly NavLinkItem[];
  pathname: string;
}

export function NavLinksGroup({ links, pathname }: NavLinksGroupProps) {
  return (
    <div className="relative z-20 hidden h-full flex-1 items-center justify-center gap-1.5 xl:flex">
      {links.map((link) => {
        const isActive =
          pathname === link.href ||
          (link.href !== "/" && pathname.startsWith(`${link.href}/`));

        const Icon = link.icon;

        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "group flex items-center gap-1.5 rounded-full px-2.5 py-1.5",
              "font-sans text-xs font-semibold tracking-wider whitespace-nowrap uppercase",
              "transition-colors duration-200 ease-out",
              "focus-visible:ring-ring outline-none focus-visible:ring-2",
              "active:scale-[0.97]",

              isActive
                ? "bg-nav-active text-brand-navy shadow-sm"
                : "text-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            {/* Individual animated icon */}
            <Icon
              size={15}
              strokeWidth={2}
              className={cn(
                "shrink-0 transition-transform duration-300 ease-out",
                link.iconAnimation,
                "group-active:scale-75",
                "motion-reduce:transform-none motion-reduce:transition-none",
              )}
            />

            <span>{link.name}</span>
          </Link>
        );
      })}
    </div>
  );
}
