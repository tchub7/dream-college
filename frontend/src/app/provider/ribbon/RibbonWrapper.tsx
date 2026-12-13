"use client";

import React from "react";
import { EmblaOptionsType } from "embla-carousel";
import AutoScroll from "embla-carousel-auto-scroll";
import { cn } from "@/lib/utils";
import useEmblaCarousel from "embla-carousel-react";

export interface ScrollWrapperProps extends EmblaOptionsType {
  children?: React.ReactNode;
  className?: string;
  scrollSpeed?: number;
}

function RibbonScrollWrapper({
  children,
  className,
  scrollSpeed = 0.7,
  ...options
}: ScrollWrapperProps) {
  const [emblaRef] = useEmblaCarousel(
    {
      dragFree: true,
      align: "start",
      duration: 3000,
      loop: true,
      ...options,
    },
    [
      AutoScroll({
        speed: scrollSpeed,
        startDelay: 700,
        stopOnInteraction: false,
        stopOnFocusIn: true,
        stopOnMouseEnter: true,
      }),
    ],
  );

  return (
    <section className={cn("relative flex w-full flex-1", className)}>
      <div
        ref={emblaRef}
        className="w-full cursor-grab touch-pan-y overflow-hidden active:cursor-grabbing"
      >
        <div className="flex">{children}</div>
      </div>
    </section>
  );
}

export default RibbonScrollWrapper;
