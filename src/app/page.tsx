import React, { Suspense } from "react";

import { cn } from "@/lib/utils";

import HeroSection from "./(website)/home/HeroSection";
import CampusInfrastructure from "./(website)/campus/page";
import StudentMonitoring from "./(website)/monitoring/StudentMonitoring";
import DsatAdmissions from "./(website)/dsat/page";

import ScrollProgressRail from "@/provider/main/ScrollProgressRail";
import { HOME_SECTIONS } from "@/provider/main/section.config";
import SectionWrapper from "@/provider/main/SectionWrapper";
import OurMilestones from "@/provider/achivements/OurMilestones";
import NeetJeePage from "./(website)/neet-jee/page";
import ForceHeroSection from "./(website)/force/components/ForceHeroSection";
import { FORCE_HERO_DATA } from "./(website)/force/components/ForceData";

export default function Home() {
  return (
    <div
      className={cn("relative isolate min-h-screen w-full", "overflow-x-clip")}
    >
      {/* Left Fixed Scroll Progress Bar + Live Section Number */}
      <ScrollProgressRail sections={HOME_SECTIONS} />

      {/* Background Layer: Grid + Multi-Wing Ambient Gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div
          className={cn(
            "academic-grid absolute inset-0",
            "opacity-30 md:opacity-60",
          )}
        />
        <div
          className="absolute -top-32 -left-32 size-130 rounded-full opacity-[0.22] blur-[90px] dark:opacity-[0.08] dark:blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, var(--navy-wing), transparent 70%)",
          }}
        />
        <div
          className="absolute top-16 -right-24 size-120 rounded-full opacity-[0.20] blur-[90px] dark:opacity-[0.06] dark:blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, var(--brand-gold), transparent 70%)",
          }}
        />
        <div
          className="absolute top-[36%] -left-36 size-140 rounded-full opacity-[0.18] blur-[100px] dark:opacity-[0.07] dark:blur-[130px]"
          style={{
            background: "radial-gradient(circle, var(--army), transparent 70%)",
          }}
        />
        <div
          className="absolute top-[46%] -right-32 size-140 rounded-full opacity-[0.20] blur-[100px] dark:opacity-[0.08] dark:blur-[130px]"
          style={{
            background:
              "radial-gradient(circle, var(--airforce), transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-10 left-1/2 size-150 -translate-x-1/2 rounded-full opacity-[0.15] blur-[110px] dark:opacity-[0.06] dark:blur-[140px]"
          style={{
            background: "radial-gradient(circle, var(--nda), transparent 70%)",
          }}
        />
      </div>

      {/* Main Content */}
      <main className="relative z-10 container mx-auto w-full">
        <Suspense fallback={null}>
          <SectionWrapper meta={HOME_SECTIONS[0]} className={cn("")}>
            <HeroSection />
          </SectionWrapper>
          {/*  */}
          <SectionWrapper meta={HOME_SECTIONS[1]} className={cn("relative")}>
            <span
              className={cn("bg-army absolute top-10 h-full w-full")}
            ></span>
            <OurMilestones />
          </SectionWrapper>
          {/*  */}
          <SectionWrapper
            meta={HOME_SECTIONS[2]}
            className={cn("bg-army relative rounded-2xl")}
          >
            <ForceHeroSection data={FORCE_HERO_DATA.army} />
            <span
              className={cn("bg-navy-wing absolute top-10 -z-10 h-full w-full")}
            ></span>
          </SectionWrapper>
          {/*  */}
          <SectionWrapper
            meta={HOME_SECTIONS[2]}
            className={cn("bg-navy-wing relative rounded-2xl")}
          >
            <ForceHeroSection data={FORCE_HERO_DATA.navy} />
            <span
              className={cn("bg-airforce absolute top-10 -z-10 h-full w-full")}
            ></span>
          </SectionWrapper>
          {/*  */}
          <SectionWrapper
            meta={HOME_SECTIONS[2]}
            className={cn("bg-airforce relative rounded-2xl")}
          >
            <ForceHeroSection data={FORCE_HERO_DATA.airforce} />
            <span
              className={cn("absolute top-10 -z-10 h-full w-full bg-zinc-50")}
            ></span>
          </SectionWrapper>
          {/*  */}
          <NeetJeePage />
          {/*  */}
          <SectionWrapper meta={HOME_SECTIONS[3]} className={cn("")}>
            <CampusInfrastructure />
            <StudentMonitoring />
          </SectionWrapper>
          {/*  */}
          <SectionWrapper meta={HOME_SECTIONS[4]} className={cn("")}>
            <DsatAdmissions />
          </SectionWrapper>
        </Suspense>
      </main>
    </div>
  );
}
