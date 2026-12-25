"use client";

import React from "react";
import {
  Monitor,
  FlaskConical,
  PlaySquare,
  BookOpen,
  Dumbbell,
  Footprints,
  Trophy,
  ShieldCheck,
  Droplets,
  Zap,
  Wifi,
  Bus,
  ArrowUpRight,
  ImageIcon,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*                                    TYPES                                   */
/* -------------------------------------------------------------------------- */

interface CampusItem {
  id: string;
  title: string;
  subtitle: string;
  imageName: string;
  accent: "primary" | "secondary" | "accent";
}

interface HostelFacility {
  id: string;
  title: string;
  description: string;
  imageName: string;
}

interface CampusFacility {
  id: string;
  title: string;
  subtitle?: string;
  icon: LucideIcon;
  tone: "primary" | "secondary" | "accent";
}

/* -------------------------------------------------------------------------- */
/*                                    DATA                                    */
/* -------------------------------------------------------------------------- */

const CAMPUSES: CampusItem[] = [
  {
    id: "boys-campus",
    title: "Boys Campus",
    subtitle: "Dedicated residential block with structured study schedule",
    imageName: "CAMPUS_BOYS_BUILDING.jpg",
    accent: "primary",
  },
  {
    id: "girls-campus",
    title: "Girls Campus",
    subtitle: "Safe, secure, and well-monitored residential environment",
    imageName: "CAMPUS_GIRLS_BUILDING.jpg",
    accent: "secondary",
  },
  {
    id: "defence-campus",
    title: "Defence Campus",
    subtitle: "Specialized training hub for Army, Navy & Air Force aspirants",
    imageName: "CAMPUS_DEFENCE_BUILDING.jpg",
    accent: "accent",
  },
];

const HOSTEL_FACILITIES: HostelFacility[] = [
  {
    id: "rooms",
    title: "Spacious & Hygienic Rooms",
    description: "Well-ventilated living quarters maintained daily.",
    imageName: "HOSTEL_ROOMS.jpg",
  },
  {
    id: "study-halls",
    title: "24×7 Study Halls",
    description: "Focused, quiet spaces with faculty supervision.",
    imageName: "HOSTEL_STUDY_HALLS.jpg",
  },
  {
    id: "mess",
    title: "Nutritious & Hygienic Food",
    description: "Balanced meals planned for student health & stamina.",
    imageName: "HOSTEL_MESS_FOOD.jpg",
  },
  {
    id: "laundry",
    title: "Laundry Facility",
    description: "In-house laundry support for hassle-free routines.",
    imageName: "HOSTEL_LAUNDRY.jpg",
  },
  {
    id: "healthcare",
    title: "Health Care & Medical Support",
    description: "On-call medical care and first-aid readiness.",
    imageName: "HOSTEL_HEALTHCARE.jpg",
  },
];

const WORLD_CLASS_FACILITIES: CampusFacility[] = [
  {
    id: "digital-classrooms",
    title: "Digital Classrooms",
    icon: Monitor,
    tone: "primary",
  },
  {
    id: "laboratories",
    title: "Advanced Laboratories",
    subtitle: "Physics, Chemistry, Biology",
    icon: FlaskConical,
    tone: "secondary",
  },
  {
    id: "lms",
    title: "Smart Learning with LMS",
    icon: PlaySquare,
    tone: "primary",
  },
  {
    id: "library",
    title: "Library & e-Resources",
    icon: BookOpen,
    tone: "primary",
  },
  {
    id: "gym",
    title: "Modern Fitness Centre & Gym",
    icon: Dumbbell,
    tone: "accent",
  },
  {
    id: "running-track",
    title: "Running Track & Sports Grounds",
    icon: Footprints,
    tone: "secondary",
  },
  {
    id: "sports",
    title: "Indoor & Outdoor Sports",
    icon: Trophy,
    tone: "primary",
  },
  {
    id: "security",
    title: "24×7 Security with CCTV",
    icon: ShieldCheck,
    tone: "secondary",
  },
  {
    id: "ro-water",
    title: "RO Purified Drinking Water",
    icon: Droplets,
    tone: "primary",
  },
  {
    id: "power",
    title: "Uninterrupted Power Supply",
    subtitle: "Generator Backup",
    icon: Zap,
    tone: "accent",
  },
  {
    id: "wifi",
    title: "High-Speed Internet",
    subtitle: "Wi-Fi",
    icon: Wifi,
    tone: "primary",
  },
  {
    id: "transport",
    title: "Transportation Facility",
    subtitle: "Selected Routes",
    icon: Bus,
    tone: "secondary",
  },
];

/* -------------------------------------------------------------------------- */
/*                              IMAGE COMPONENT                               */
/* -------------------------------------------------------------------------- */

function ImagePlaceholder({
  fileName,
  className,
}: {
  fileName: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2",
        "bg-muted/50 text-muted-foreground",
        "border-border/70 rounded-xl border",
        "transition-colors duration-300",
        className,
      )}
    >
      <ImageIcon className="size-7 opacity-50" />

      <span className="font-mono text-[10px] font-medium break-all sm:text-xs">
        {fileName}
      </span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                              SECTION HEADER                                */
/* -------------------------------------------------------------------------- */

function SectionHeader({
  eyebrow,
  title,
  description,
  centered = true,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        centered ? "items-center text-center" : "items-start text-left",
      )}
    >
      <span className="text-brand-red text-xs font-bold tracking-[0.18em] uppercase">
        {eyebrow}
      </span>

      <h3 className="font-mona text-2xl leading-tight font-bold tracking-tight sm:text-3xl lg:text-4xl">
        {title}
      </h3>

      {description && (
        <p className="text-muted-foreground max-w-2xl text-sm leading-relaxed sm:text-base">
          {description}
        </p>
      )}

      <span
        aria-hidden="true"
        className="bg-brand-gold mt-1 h-1 w-12 rounded-full"
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                              CAMPUS CARD                                   */
/* -------------------------------------------------------------------------- */

function CampusCard({ campus }: { campus: CampusItem }) {
  return (
    <article
      className={cn(
        "group bg-card border-border/70 overflow-hidden rounded-2xl border",
        "transition-all duration-300",
        "hover:border-brand-red/30 hover:-translate-y-1 hover:shadow-lg",
      )}
    >
      <div className="relative p-2.5 pb-0">
        <ImagePlaceholder
          fileName={campus.imageName}
          className="aspect-4/3 w-full rounded-xl"
        />

        <span
          className={cn(
            "absolute top-5 left-5 rounded-md px-3 py-1",
            "text-[10px] font-bold tracking-wider text-white uppercase",
            campus.accent === "primary" && "bg-brand-navy",
            campus.accent === "secondary" && "bg-brand-red",
            campus.accent === "accent" && "bg-brand-gold text-brand-navy",
          )}
        >
          {campus.title}
        </span>
      </div>

      <div className="flex items-center justify-between gap-3 p-5">
        <div>
          <h4 className="text-card-foreground text-lg font-bold">
            {campus.title}
          </h4>

          <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
            {campus.subtitle}
          </p>
        </div>

        <div className="bg-muted group-hover:bg-brand-red flex size-10 shrink-0 items-center justify-center rounded-full transition-colors duration-300">
          <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
        </div>
      </div>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/*                            HOSTEL FACILITY CARD                            */
/* -------------------------------------------------------------------------- */

function HostelCard({ item }: { item: HostelFacility }) {
  return (
    <article className="group bg-card border-border/70 overflow-hidden rounded-xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      <div className="p-2">
        <ImagePlaceholder
          fileName={item.imageName}
          className="aspect-4/3 w-full"
        />
      </div>

      <div className="px-4 pt-2 pb-5">
        <h4 className="text-card-foreground text-sm font-bold sm:text-base">
          {item.title}
        </h4>

        <p className="text-muted-foreground mt-2 text-xs leading-relaxed sm:text-sm">
          {item.description}
        </p>
      </div>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/*                           FACILITY FEATURE CARD                            */
/* -------------------------------------------------------------------------- */

function FacilityCard({ facility }: { facility: CampusFacility }) {
  const Icon = facility.icon;

  return (
    <article className="group bg-card border-border/70 hover:border-brand-red/30 flex min-h-36 flex-col items-start rounded-xl border p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-5">
      <div
        className={cn(
          "mb-4 flex size-11 items-center justify-center rounded-xl",
          "transition-transform duration-300 group-hover:scale-105",
          facility.tone === "primary" && "bg-primary/10 text-primary",
          facility.tone === "secondary" && "bg-brand-red/10 text-brand-red",
          facility.tone === "accent" &&
            "bg-brand-gold/20 text-brand-navy dark:text-brand-gold",
        )}
      >
        <Icon className="size-5 stroke-[1.8]" />
      </div>

      <h4 className="text-card-foreground text-sm leading-snug font-bold">
        {facility.title}
      </h4>

      {facility.subtitle && (
        <p className="text-muted-foreground mt-1 text-xs">
          {facility.subtitle}
        </p>
      )}
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/*                               MAIN COMPONENT                               */
/* -------------------------------------------------------------------------- */

export default function CampusInfrastructure(): React.JSX.Element {
  return (
    <section
      id="campus-infrastructure"
      className="text-foreground relative w-full py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-1440px mx-auto flex w-11/12 flex-col gap-20 lg:gap-24">
        {/* HERO SECTION */}

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
            <span className="text-brand-red mb-4 text-xs font-bold tracking-[0.2em] uppercase">
              Life at Dream Defence Academy
            </span>

            <h2 className="font-mona text-4xl leading-[1.12] font-bold tracking-tight sm:text-5xl lg:text-6xl">
              A Campus Designed
              <span className="text-brand-red block">for Excellence.</span>
            </h2>

            <p className="text-muted-foreground mt-6 max-w-xl text-sm leading-7 sm:text-base">
              A safe, disciplined and student-centric residential environment
              designed to support academic excellence, physical fitness and
              all-round development.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              {[
                "Academic Excellence",
                "Residential Care",
                "Defence Training",
              ].map((item) => (
                <span
                  key={item}
                  className="border-border bg-card rounded-full border px-4 py-2 text-xs font-semibold sm:text-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="group lg:col-span-5">
            <div className="border-border/70 bg-card relative rounded-4xl border p-2 shadow-sm">
              <ImagePlaceholder
                fileName="HERO_STUDENTS_BANNER.jpg"
                className="aspect-5/4 w-full"
              />

              <div className="bg-brand-navy/95 absolute right-5 bottom-5 left-5 rounded-xl border border-white/20 p-4 text-white backdrop-blur-sm">
                <p className="text-brand-gold text-[10px] font-bold tracking-widest uppercase">
                  Dream Defence Academy
                </p>

                <p className="mt-1 text-sm font-semibold sm:text-base">
                  Building Future Leaders
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CAMPUS LOCATIONS */}

        <div className="flex flex-col gap-10">
          <SectionHeader
            eyebrow="Our Campuses"
            title="Purpose-Built Learning Environments"
            description="Dedicated campuses designed to provide the right environment for learning, living and defence preparation."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CAMPUSES.map((campus) => (
              <CampusCard key={campus.id} campus={campus} />
            ))}
          </div>
        </div>

        {/* HOSTEL FACILITIES */}

        <div className="flex flex-col gap-10">
          <SectionHeader
            eyebrow="Residential Life"
            title="A Comfortable Home Away From Home"
            description="Separate residential facilities for boys and girls, with essential amenities for a comfortable and disciplined lifestyle."
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {HOSTEL_FACILITIES.map((item) => (
              <HostelCard key={item.id} item={item} />
            ))}
          </div>
        </div>

        {/* CAMPUS FACILITIES */}

        <div className="flex flex-col gap-10">
          <SectionHeader
            eyebrow="Campus Amenities"
            title="Everything Students Need to Excel"
            description="Modern infrastructure and essential facilities supporting academic, physical and personal development."
          />

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-6">
            {WORLD_CLASS_FACILITIES.map((facility) => (
              <FacilityCard key={facility.id} facility={facility} />
            ))}
          </div>
        </div>

        {/* FINAL BANNER */}

        <div className="bg-brand-navy relative overflow-hidden rounded-2xl p-7 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <span className="text-brand-gold text-xs font-bold tracking-[0.2em] uppercase">
                More Than Education
              </span>

              <h3 className="font-mona mt-4 text-3xl leading-tight font-bold text-white sm:text-4xl">
                A Complete Residential
                <span className="text-brand-gold block">
                  Learning Environment.
                </span>
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
                Dream Defence Academy & Dream Junior College
              </p>
            </div>

            <div className="md:col-span-7">
              <ImagePlaceholder
                fileName="STUDENTS_RUNNING_FORMATION.jpg"
                className="aspect-16/7 w-full border-white/20 bg-white/5 text-white/60"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
