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
      {/* TOP: Horizontal Scroll Progress Bar */}
      <aside
        aria-label="Page scroll progress"
        className="pointer-events-none fixed top-7 left-0 z-50 h-0.75 w-full"
      >
        {/* Background Track */}
        <div className="relative h-full w-full overflow-hidden">
          {/* Active Gradient Progress */}
          <div
            className={cn(
              "absolute top-0 left-0 h-full rounded-r-full",
              "via-brand-red bg-linear-to-r from-blue-500 to-yellow-400",
              "transition-[width] duration-200 ease-out",
            )}
            style={{
              width: `${progress}%`,
            }}
          />
        </div>
      </aside>

      {/* RIGHT: Active Section Label */}
    </>
  );
}
