"use client";

import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function NavBrandTab() {
  return (
    <section className={cn("flex items-center justify-center")}>
      <div
        className={cn(
          "text-secondary relative z-20 flex h-12 items-center justify-center rounded-4xl px-10",
          // "w-42 max-w-7xl sm:w-60 md:w-75",
        )}
      >
        {/**
         * _______________________ covcave nav _______________________
         * >> left top popped cruve has two shadows left top and right top
         */}
        {/* Left Inverted Concave Curve */}

        {/* <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 -left-4.75 size-5 bg-[radial-gradient(circle_at_0_0,transparent_20px,var(--nav-bar)_21px)]"
        /> */}
        {/* Right Inverted Concave Curve */}
        {/* <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-4.75 bottom-0 size-5 bg-[radial-gradient(circle_at_100%_0,transparent_20px,var(--nav-bar)_21px)]"
        /> */}
        {/* */}
        {/* logo and title */}
        <Link href={"/"}>
          <div className="flex items-center gap-2">
            <Image
              src="/college-logo/dream-logo.png"
              alt="Dream Educational Institution Logo"
              width={80}
              height={80}
              priority
              className="mt-1 size-10 rounded-lg bg-gray-200 object-contain sm:size-10"
            />
            {/* DREAM title */}
            <div
              className={cn(
                "text-secondary dark:text-foreground mt-1 flex gap-1 text-3xl font-black tracking-wider sm:text-4xl",
              )}
            >
              DREAM <span className={cn("hidden")}>COLLEGE</span>
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}
