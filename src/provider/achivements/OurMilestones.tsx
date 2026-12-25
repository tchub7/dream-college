"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";

import { cn } from "@/lib/utils";
import { useRouter, useSearchParams } from "next/navigation";

import { defencelogo, DefenceLogos } from "./milestoneAssests";
import DefenceForceCard from "./DefenceForceCard";

interface MilestoneTabItem {
  id: string;
  name: string;
  searchKey: string;
}

const MILESTONE_TABS: MilestoneTabItem[] = [
  { id: "army", name: "Indian Army", searchKey: "Army" },
  { id: "navy", name: "Indian Navy", searchKey: "Navy" },
  { id: "airforce", name: "Indian Air Force", searchKey: "airforce" },
];

const forcesData = [
  {
    id: "army",
    forceName: "Indian Army",
    logoUrl: "/logos/army-logo.png",
    description: "Serving with courage, discipline and dedication",
    totalStudents: "1,040+",
    jobLink: "/auth/signup",
    categories: [
      { name: "GD", count: "780+" },
      { name: "NURSING", count: "260+" },
    ],
  },
  {
    id: "navy",
    forceName: "Indian Navy",
    logoUrl: "/logos/navy-logo.png",
    description: "Building careers with courage and commitment",
    totalStudents: "610+",
    jobLink: "/auth/signup",
    categories: [
      { name: "MR", count: "320+" },
      { name: "SSR", count: "290+" },
    ],
  },
  {
    id: "airforce",
    forceName: "Indian Air Force",
    logoUrl: "/logos/airforce-logo.png",
    description: "Preparing aspirants to rise above the ordinary",
    totalStudents: "350+",
    jobLink: "/auth/signup",
    categories: [
      { name: "GD", count: "180+" },
      { name: "AIRMEN", count: "170+" },
    ],
  },
];

const getLogo = (name: string): defencelogo | undefined =>
  DefenceLogos.find(
    (item: defencelogo) => item.name.toLowerCase() === name.toLowerCase(),
  );

export default function OurMilestones(): React.JSX.Element {
  const router = useRouter();
  const searchParams = useSearchParams();

  const sectionRef = useRef<HTMLDivElement | null>(null);

  const [carouselApi, setCarouselApi] = useState<CarouselApi>();

  const requestedTab = searchParams.get("tab") ?? "army";

  const activeTab = forcesData.some((force) => force.id === requestedTab)
    ? requestedTab
    : "army";

  // Update URL and active tab.
  const handleTabChange = (value: string) => {
    if (!forcesData.some((force) => force.id === value)) return;

    const params = new URLSearchParams(searchParams.toString());
    params.set("tab", value);

    router.replace(`?${params.toString()}`, {
      scroll: false,
    });

    sectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  };

  // Move carousel when tab changes.
  useEffect(() => {
    const selectedIndex = forcesData.findIndex(
      (force) => force.id === activeTab,
    );

    if (selectedIndex !== -1) {
      carouselApi?.scrollTo(selectedIndex);
    }
  }, [activeTab, carouselApi]);

  // Update active tab when user swipes carousel on mobile.
  useEffect(() => {
    if (!carouselApi) return;

    const handleSelect = () => {
      // Desktop displays all three cards simultaneously.
      // Swipe-based selection is relevant on mobile.
      if (window.matchMedia("(min-width: 768px)").matches) return;

      const selectedIndex = carouselApi.selectedScrollSnap();
      const selectedForce = forcesData[selectedIndex];

      if (selectedForce && selectedForce.id !== activeTab) {
        const params = new URLSearchParams(searchParams.toString());
        params.set("tab", selectedForce.id);

        router.replace(`?${params.toString()}`, {
          scroll: false,
        });
      }
    };

    carouselApi.on("select", handleSelect);

    return () => {
      carouselApi.off("select", handleSelect);
    };
  }, [carouselApi, activeTab, router, searchParams]);

  const triggerClass = cn(
    "group relative flex size-20 flex-col items-center justify-center  sm:size-24 lg:size-28",
    "rounded-xl border border-transparent",
    "transition-all duration-300",
    "text-muted-foreground ",
    "hover:bg-muted/60 hover:text-foreground",
    "data-[state=active]:border-primary/30",
    "data-[state=active]:bg-primary-soft",
    "data-[state=active]:text-primary",
    "data-[state=active]:shadow-md",
  );

  return (
    <section
      ref={sectionRef}
      className={cn(
        "bg-surface relative my-1 flex min-h-fit w-full justify-center py-2 sm:py-2 lg:py-6",
        "text-foreground rounded-2xl",
        "border-brand-blue/10 border",
        "",
      )}
    >
      {/* Seamless Background Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-125 w-190 -translate-x-1/2 rounded-full opacity-[0.12] blur-[140px] dark:opacity-[0.10]"
        style={{
          background:
            "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 flex w-11/12 max-w-6xl flex-col items-center py-4 xl:max-w-7xl">
        {/* Navigation Tabs */}
        <Tabs
          value={activeTab}
          onValueChange={handleTabChange}
          className="flex w-full flex-col items-center"
        >
          <div className="flex w-full justify-center">
            <TabsList
              className={cn(
                "inline-flex h-auto items-center gap-2 sm:gap-3 lg:gap-4",
                "border-border bg-card/50 rounded-2xl border p-1.5 shadow-md backdrop-blur-sm sm:p-2",
              )}
            >
              {MILESTONE_TABS.map((tab) => {
                const logo = getLogo(tab.searchKey);

                return (
                  <TabsTrigger
                    key={tab.id}
                    value={tab.id}
                    aria-label={tab.name}
                    className={triggerClass}
                  >
                    <div className="relative size-12 sm:size-15 lg:size-18">
                      {logo?.href && (
                        <Image
                          src={logo.href}
                          alt={logo.name}
                          priority
                          fill
                          sizes="(max-width: 640px) 48px, (max-width: 1024px) 60px, 72px"
                          className={cn(
                            "object-contain p-1",
                            "transition-transform duration-300",
                            "group-hover:scale-105",
                          )}
                        />
                      )}
                    </div>

                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute bottom-0 left-1/2 h-1 w-4/5",
                        "-translate-x-1/2 rounded-full",
                        "via-primary bg-linear-to-r from-transparent to-transparent",
                        "opacity-0 transition-opacity duration-300",
                        "group-data-[state=active]:opacity-100",
                      )}
                    />

                    <span className="pb-1 text-[9px] leading-tight font-semibold tracking-wider text-wrap uppercase sm:text-[10px]">
                      {tab.name}
                    </span>
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </div>
        </Tabs>

        {/* Heading Section */}
        <div className="mx-auto mt-4 mb-2 max-w-2xl text-center lg:mt-6 lg:mb-10">
          <h2 className="text-foreground text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Serving With <span className="text-primary">Pride</span>
          </h2>
        </div>

        {/* Defence Forces Carousel */}
        <Carousel
          setApi={setCarouselApi}
          opts={{
            align: "start",
            loop: false,
            dragFree: false,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-3 md:-ml-4 lg:-ml-7">
            {forcesData.map((force) => {
              const isActive = activeTab === force.id;

              return (
                <CarouselItem
                  key={force.id}
                  className={cn(
                    "basis-full pl-3",
                    "md:basis-1/3 md:pl-4",
                    "lg:pl-7",
                  )}
                >
                  <div className="flex h-full w-full justify-center pt-4 pb-2">
                    <DefenceForceCard
                      id={force.id}
                      forceName={force.forceName}
                      logoUrl={force.logoUrl}
                      description={force.description}
                      totalStudents={force.totalStudents}
                      categories={force.categories}
                      isActive={isActive}
                      jobLink={force.jobLink}
                      onSelect={() => handleTabChange(force.id)}
                    />
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
        </Carousel>
        {/* Carousel Pagination */}
        <div className="mt-6 flex items-center justify-center gap-2.5">
          {forcesData.map((force, index) => {
            const isActive = activeTab === force.id;

            return (
              <button
                key={force.id}
                type="button"
                aria-label={`Go to ${force.forceName}`}
                aria-current={isActive ? "true" : undefined}
                onClick={() => {
                  carouselApi?.scrollTo(index);
                  handleTabChange(force.id);
                }}
                className={cn(
                  "group flex h-5 items-center justify-center",
                  "cursor-pointer rounded-full",
                  "transition-all duration-300 ease-in-out",
                )}
              >
                <span
                  className={cn(
                    "block h-2 rounded-full",
                    "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isActive
                      ? "bg-primary w-7 shadow-sm"
                      : "bg-border hover:bg-muted-foreground/60 w-2",
                  )}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
