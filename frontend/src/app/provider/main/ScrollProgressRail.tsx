"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";
import type { SectionMeta } from "./section.config";

interface ScrollProgressRailProps {
  sections: readonly SectionMeta[];
}

export default function ScrollProgressRail({
  sections,
}: ScrollProgressRailProps) {
  const [progress, setProgress] = useState(0);
  const [activeLabel, setActiveLabel] = useState(
    sections[0]?.label ?? "Overview",
  );
  const [labelVisible, setLabelVisible] = useState(true);

  useEffect(() => {
    if (!sections.length) return;

    let animationFrame = 0;
    let labelTimer: ReturnType<typeof setTimeout>;

    // Update scroll progress efficiently.
    const handleScroll = () => {
      cancelAnimationFrame(animationFrame);

      animationFrame = requestAnimationFrame(() => {
        const scrollableHeight =
          document.documentElement.scrollHeight - window.innerHeight;

        const percentage =
          scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;

        setProgress(Math.min(Math.max(percentage, 0), 100));
      });
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll, {
      passive: true,
    });

    // Observe active section.
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        const activeId = visibleEntries[0]?.target.id;

        if (!activeId) return;

        const activeSection = sections.find(
          (section) => section.id === activeId,
        );

        if (!activeSection) return;

        setActiveLabel((currentLabel) => {
          if (currentLabel === activeSection.label) return currentLabel;

          clearTimeout(labelTimer);
          setLabelVisible(false);

          labelTimer = setTimeout(() => {
            setActiveLabel(activeSection.label);

            requestAnimationFrame(() => {
              setLabelVisible(true);
            });
          }, 150);

          return currentLabel;
        });
      },
      {
        rootMargin: "-25% 0px -25% 0px",
        threshold: [0.1, 0.35, 0.6],
      },
    );

    sections.forEach(({ id }) => {
      const element = document.getElementById(id);

      if (element) observer.observe(element);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);

      cancelAnimationFrame(animationFrame);
      clearTimeout(labelTimer);

      observer.disconnect();
    };
  }, [sections]);

  return (
    <>
      {/* LEFT: Gradient Scroll Progress Bar */}
      <aside
        aria-label="Page scroll progress"
        className={cn(
          "pointer-events-none fixed inset-y-8 left-1.5 z-50",
          "flex items-stretch md:left-4 lg:left-6",
        )}
      >
        {/* Background Track */}
        <div
          className={cn(
            "relative h-full w-0.5 overflow-hidden rounded-full",
            "bg-border/60",
          )}
        >
          {/* Active Gradient Progress */}
          <div
            className={cn(
              "absolute top-0 left-0 w-full rounded-full",
              "via-brand-red bg-linear-to-b from-blue-500 to-yellow-400",
              "transition-[height] duration-200 ease-out",
            )}
            style={{
              height: `${progress}%`,
            }}
          />
        </div>
      </aside>

      {/* RIGHT: Active Section Label */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none fixed top-1/2 right-1 z-40",
          "-translate-y-1/2",
          "flex items-center gap-2.5",
          "md:right-2 lg:right-4",
        )}
      >
        {/* Active Section Label */}
        <span
          className={cn(
            "rotate-180 [writing-mode:vertical-rl]",
            "whitespace-nowrap uppercase",
            "font-mono font-medium",
            "text-[9px] md:text-[10px]",
            "tracking-[0.22em] md:tracking-[0.28em]",
            "text-foreground/45 dark:text-foreground/40",
            "select-none",
            "transition-all duration-500 ease-in-out",
            labelVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-2 opacity-0",
          )}
        >
          {/* {activeLabel} */}
        </span>
      </div>
    </>
  );
}
