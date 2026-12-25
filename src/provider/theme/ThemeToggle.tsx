"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

type ThemeToggleProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "onClick" | "role" | "aria-checked"
>;

export default function ThemeToggle({ className, ...props }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  if (!mounted) {
    return (
      <div
        aria-hidden="true"
        className="bg-input/60 h-8 w-16 shrink-0 rounded-full opacity-50"
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      {...props}
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Toggle dark and light mode"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "focus-visible:outline-primary relative inline-flex h-6 w-16 shrink-0 cursor-pointer items-center justify-between rounded-full border border-white/15 px-1 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2",
        isDark ? "bg-slate-900" : "bg-sky-100",
        className,
      )}
    >
      {/* Left: Sun Icon (Light Mode) */}
      <Sun
        aria-hidden="true"
        className={cn(
          "relative left-0.5 z-10 size-4 transition-colors duration-300",
          !isDark ? "text-amber-500" : "text-slate-400",
        )}
      />

      {/* Right: Moon Icon (Dark Mode) */}
      <Moon
        aria-hidden="true"
        className={cn(
          "relative z-10 size-4 transition-colors duration-300",
          isDark ? "text-sky-300" : "text-slate-500",
        )}
      />

      {/* Sliding White Dot (Thumb) */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute size-5 rounded-full bg-white shadow-md transition-transform duration-300",
          isDark ? "translate-x-9" : "translate-x-0",
        )}
      />
    </button>
  );
}
