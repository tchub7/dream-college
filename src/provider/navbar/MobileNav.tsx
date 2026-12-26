"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import ThemeToggle from "../theme/ThemeToggle";

interface NavLinkItem {
  name: string;
  href: string;
}

// 1. BUTTON ONLY (Pill lopala pettadaniki)

import { Menu, X } from "lucide-react";

interface MobileNavButtonProps {
  isOpen: boolean;
  onToggle: () => void;
}

export function MobileNavButton({ isOpen, onToggle }: MobileNavButtonProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      aria-controls="mobile-nav-menu"
      aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
      className={cn(
        "group relative inline-flex size-8 items-center justify-center",
        "rounded-full border border-white/15",
        "bg-brand-navy text-white",
        "shadow-[3px_3px_8px_rgba(15,36,77,0.22),inset_0_1px_0_rgba(255,255,255,0.12)]",
        "transition-all duration-300 ease-out",
        "hover:bg-brand-red hover:shadow-lg",
        "active:scale-90",
        "focus-visible:ring-brand-gold focus-visible:ring-2 focus-visible:outline-none",
      )}
    >
      <span className="relative flex size-5 items-center justify-center">
        <Menu
          className={cn(
            "absolute size-5 transition-all duration-300",
            isOpen
              ? "scale-0 rotate-90 opacity-0"
              : "scale-100 rotate-0 opacity-100",
          )}
          strokeWidth={2.2}
        />

        <X
          className={cn(
            "absolute size-5 transition-all duration-300",
            isOpen
              ? "scale-100 rotate-0 opacity-100"
              : "scale-0 -rotate-90 opacity-0",
          )}
          strokeWidth={2.2}
        />
      </span>
    </button>
  );
}
// 2. MENU ONLY (overflow-hidden div bayata pettadaniki)
interface MobileNavMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: readonly NavLinkItem[];
  pathname: string;
  isMounted: boolean;
  isSessionLoading: boolean;
  isUserLoggedIn: boolean;
  onSignOut: () => Promise<void>;
}

export function MobileNavMenu({
  isOpen,
  onClose,
  navLinks,
  pathname,
  isMounted,
  isSessionLoading,
  isUserLoggedIn,
  onSignOut,
}: MobileNavMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const prevPathnameRef = useRef(pathname);

  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      onClose();
      prevPathnameRef.current = pathname;
    }
  }, [pathname, onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Button meeda click chesinappudu double-toggle avvakunda skip chesthunnam
      if (target.closest('[aria-controls="mobile-nav-menu"]')) return;
      if (
        menuRef.current &&
        !menuRef.current.contains(target) &&
        !target.closest("[data-radix-popper-content-wrapper]")
      ) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("click", handleClickOutside);
    };
  }, [isOpen, onClose]);

  return (
    <div
      ref={menuRef}
      id="mobile-nav-menu"
      className={cn(
        "absolute top-full right-5 z-50 mt-3 w-72 max-w-[calc(100vw-2.5rem)] origin-top-right transition-all duration-300 ease-out sm:right-8 lg:right-12 xl:hidden",
        isOpen
          ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
          : "pointer-events-none -translate-y-3 scale-95 opacity-0",
      )}
    >
      <div className="border-border bg-surface text-surface-foreground flex flex-col items-center space-y-1.5 rounded-2xl border p-4 shadow-xl">
        {navLinks.map((link, index) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              style={{ transitionDelay: isOpen ? `${index * 40}ms` : "0ms" }}
              className={cn(
                "flex w-full items-center justify-center rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-300 ease-out",
                isOpen
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-2 opacity-0",
                isActive
                  ? "bg-primary-soft text-primary-soft-foreground font-semibold"
                  : "text-foreground hover:bg-muted hover:text-primary",
              )}
            >
              {link.name}
            </Link>
          );
        })}

        <hr className="border-border/60 my-2 w-full" />

        <div className="flex w-full items-center justify-between px-3 py-1">
          <span className="text-muted-foreground text-sm font-medium">
            Theme
          </span>
          <ThemeToggle />
        </div>

        {!isMounted || isSessionLoading ? (
          <div className="flex w-full items-center justify-center py-3">
            <Loader2 className="text-muted-foreground size-5 animate-spin" />
          </div>
        ) : isUserLoggedIn ? (
          <button
            type="button"
            onClick={() => {
              onClose();
              void onSignOut();
            }}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90 mt-2 flex w-full cursor-pointer justify-center rounded-lg px-4 py-2.5 text-sm font-bold transition-all active:scale-95"
          >
            Logout
          </button>
        ) : (
          <Link
            href="/auth/signup"
            onClick={onClose}
            className="bg-primary text-primary-foreground hover:bg-primary/90 mt-2 flex w-full cursor-pointer justify-center rounded-lg px-4 py-2.5 text-sm font-bold transition-all active:scale-95"
          >
            Login
          </Link>
        )}
      </div>
    </div>
  );
}
