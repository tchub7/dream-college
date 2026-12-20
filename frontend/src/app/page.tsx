import { cn } from "@/lib/utils";

import { Contact } from "lucide-react";
import OurMilestones from "./provider/achivements/OurMilestones";

import { Suspense } from "react";
import HeroSection from "./(website)/home/HeroSection";
import AboutPage from "./(website)/about/page";
import Footer from "./(website)/footer/page";

export default function Home() {
  return (
    <div
      className={cn("relative isolate min-h-screen w-full", "overflow-x-clip")}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* 1. Technical Grid */}
        <div
          className={cn(
            "academic-grid absolute inset-0",
            "opacity-20 md:opacity-60",
          )}
        />
      </div>
      {/* </div>}  */}

      <main className="relative z-10 container mx-auto w-full">
        <HeroSection />
        <Suspense fallback={null}>
          <OurMilestones />
        </Suspense>
        <AboutPage />
      </main>
    </div>
  );
}
