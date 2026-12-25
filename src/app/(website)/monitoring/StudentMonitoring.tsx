"use client";

import React from "react";
import {
  CalendarClock,
  ClipboardCheck,
  Activity,
  Target,
  Users,
  TrendingUp,
  FileBarChart2,
  UserCheck,
  Award,
  Crosshair,
  CheckSquare,
  GraduationCap,
  BarChart3,
  Trophy,
  Handshake,
  Flag,
  ImageIcon,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*                                    TYPES                                   */
/* -------------------------------------------------------------------------- */

interface FeaturePoint {
  id: string;
  title: string;
  subtitle?: string;
  icon: LucideIcon;
}

interface OutcomeItem {
  id: string;
  title: string;
  icon: LucideIcon;
  tone: "navy" | "red";
}

/* -------------------------------------------------------------------------- */
/*                                    DATA                                    */
/* -------------------------------------------------------------------------- */

const MONITORING_POINTS: FeaturePoint[] = [
  {
    id: "attendance",
    title: "Daily Class Attendance & Punctuality",
    icon: CalendarClock,
  },
  {
    id: "subject-learning",
    title: "Subject-wise Learning & Practice Monitoring",
    icon: ClipboardCheck,
  },
  {
    id: "fitness-discipline",
    title: "Physical Fitness & Discipline Tracking",
    icon: Activity,
  },
  {
    id: "progress-review",
    title: "Weekly & Monthly Progress Review",
    icon: Target,
  },
  {
    id: "mentor-mentee",
    title: "Mentor–Mentee Support for Every Student",
    icon: Users,
  },
];

const PERFORMANCE_POINTS: FeaturePoint[] = [
  {
    id: "regular-tests",
    title: "Regular Tests",
    subtitle: "Topic-wise, Unit-wise & Full Length",
    icon: TrendingUp,
  },
  {
    id: "analysis-reports",
    title: "Performance Analysis & Detailed Reports",
    icon: FileBarChart2,
  },
  {
    id: "learning-plans",
    title: "Individual Learning Plans",
    subtitle: "Based on Strengths & Gaps",
    icon: UserCheck,
  },
  {
    id: "rank-assessment",
    title: "Rank, Improvement & Target Assessment",
    icon: Award,
  },
  {
    id: "exam-readiness",
    title: "Exam Readiness",
    subtitle: "IIT-JEE / NEET / TG-EAPCET / NDA",
    icon: Crosshair,
  },
];

const PARENT_COMMUNICATION_POINTS = [
  {
    id: "academic-updates",
    title: "Regular Academic Updates",
    subtitle: "Attendance, Test Scores, Progress",
  },
  {
    id: "ptm",
    title: "Periodic Parent–Teacher Meetings (PTM)",
  },
  {
    id: "early-alerts",
    title: "Early Alerts & Personal Counselling (If Needed)",
  },
  {
    id: "career-guidance",
    title: "Exam Preparation & Career Guidance Updates",
  },
  {
    id: "channels",
    title: "Transparent and Continuous Communication",
    subtitle: "via Calls / SMS / App / WhatsApp",
  },
];

const OUTCOMES: OutcomeItem[] = [
  {
    id: "better-discipline",
    title: "Better Discipline",
    icon: GraduationCap,
    tone: "navy",
  },
  {
    id: "continuous-growth",
    title: "Continuous Academic Growth",
    icon: BarChart3,
    tone: "red",
  },
  {
    id: "higher-results",
    title: "Higher Results",
    icon: Trophy,
    tone: "red",
  },
  {
    id: "exam-readiness",
    title: "Exam Readiness",
    icon: Target,
    tone: "red",
  },
  {
    id: "parent-partnership",
    title: "Strong Parent–Institution Partnership",
    icon: Handshake,
    tone: "navy",
  },
  {
    id: "all-round",
    title: "All-round Development & Success",
    icon: Flag,
    tone: "red",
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
        "bg-muted/50 text-muted-foreground border-border/70",
        "flex flex-col items-center justify-center gap-2 rounded-xl border",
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
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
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

      <span className="bg-brand-gold mt-1 h-1 w-12 rounded-full" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                             FEATURE LIST CARD                              */
/* -------------------------------------------------------------------------- */

function FeatureListCard({
  title,
  eyebrow,
  points,
  variant,
}: {
  title: string;
  eyebrow: string;
  points: FeaturePoint[];
  variant: "navy" | "red";
}) {
  return (
    <article className="bg-card border-border/70 flex h-full flex-col overflow-hidden rounded-2xl border transition-shadow duration-300 hover:shadow-lg">
      <div
        className={cn(
          "px-5 py-5",
          variant === "navy" ? "bg-brand-navy" : "bg-brand-red",
        )}
      >
        <span className="text-[10px] font-bold tracking-[0.18em] text-white/60 uppercase">
          {eyebrow}
        </span>

        <h3 className="mt-1 text-base font-bold text-white sm:text-lg">
          {title}
        </h3>
      </div>

      <ul className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        {points.map((item) => {
          const Icon = item.icon;

          return (
            <li
              key={item.id}
              className="group bg-muted/40 border-border/50 hover:border-brand-red/30 flex items-center gap-3 rounded-xl border p-3 transition-colors duration-200"
            >
              <div
                className={cn(
                  "flex size-10 shrink-0 items-center justify-center rounded-lg",
                  variant === "navy"
                    ? "bg-primary/10 text-primary"
                    : "bg-brand-red/10 text-brand-red",
                )}
              >
                <Icon className="size-5 stroke-[1.8]" />
              </div>

              <div>
                <p className="text-card-foreground text-sm leading-snug font-semibold">
                  {item.title}
                </p>

                {item.subtitle && (
                  <p className="text-muted-foreground mt-1 text-xs leading-relaxed">
                    {item.subtitle}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/*                           PARENT COMMUNICATION                             */
/* -------------------------------------------------------------------------- */

function ParentCommunication() {
  return (
    <div className="bg-card border-border/70 grid grid-cols-1 items-center gap-7 rounded-2xl border p-4 shadow-sm sm:p-6 md:grid-cols-12 lg:gap-10 lg:p-8">
      <div className="group md:col-span-6">
        <ImagePlaceholder
          fileName="PARENT_TEACHER_MEETING.jpg"
          className="aspect-16/11 w-full"
        />
      </div>

      <div className="flex flex-col gap-5 md:col-span-6">
        <div>
          <span className="text-brand-red text-xs font-bold tracking-[0.18em] uppercase">
            Parent Partnership
          </span>

          <h3 className="font-mona mt-2 text-2xl leading-tight font-bold sm:text-3xl">
            Parents Stay Connected
          </h3>

          <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
            Maintaining transparent communication between parents, teachers and
            students throughout the academic journey.
          </p>
        </div>

        <ul className="flex flex-col gap-3">
          {PARENT_COMMUNICATION_POINTS.map((point) => (
            <li
              key={point.id}
              className="border-border/60 flex items-start gap-3 border-b pb-3 last:border-0"
            >
              <CheckSquare className="text-brand-red mt-0.5 size-5 shrink-0" />

              <div>
                <p className="text-card-foreground text-sm font-semibold sm:text-base">
                  {point.title}
                </p>

                {point.subtitle && (
                  <p className="text-muted-foreground mt-1 text-xs sm:text-sm">
                    {point.subtitle}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                              OUTCOME CARD                                  */
/* -------------------------------------------------------------------------- */

function OutcomeCard({ outcome }: { outcome: OutcomeItem }) {
  const Icon = outcome.icon;

  return (
    <article className="group bg-card border-border/70 flex min-h-36 flex-col items-center justify-center rounded-xl border p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-5">
      <div
        className={cn(
          "mb-4 flex size-12 items-center justify-center rounded-xl",
          outcome.tone === "red"
            ? "bg-brand-red/10 text-brand-red"
            : "bg-primary/10 text-primary",
        )}
      >
        <Icon className="size-6 stroke-[1.8] transition-transform duration-300 group-hover:scale-110" />
      </div>

      <h4 className="text-card-foreground text-sm leading-snug font-bold">
        {outcome.title}
      </h4>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/*                               MAIN COMPONENT                               */
/* -------------------------------------------------------------------------- */

export default function StudentMonitoring(): React.JSX.Element {
  return (
    <section
      id="student-monitoring"
      className="text-foreground relative w-full py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto flex w-11/12 max-w-360 flex-col gap-20 lg:gap-24">
        {/* HERO SECTION */}

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
            <span className="text-brand-red mb-4 text-xs font-bold tracking-[0.2em] uppercase">
              Student Development System
            </span>

            <h2 className="font-mona text-4xl leading-[1.12] font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Every Student&apos;s
              <span className="text-brand-red block">Progress Matters.</span>
            </h2>

            <p className="text-muted-foreground mt-6 max-w-xl text-sm leading-7 sm:text-base">
              A structured and transparent system that monitors academic
              performance, physical development and student discipline while
              keeping parents informed at every stage.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              {[
                "Academic Monitoring",
                "Performance Tracking",
                "Parent Partnership",
              ].map((item) => (
                <span
                  key={item}
                  className="bg-card border-border rounded-full border px-4 py-2 text-xs font-semibold sm:text-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="group lg:col-span-5">
            <div className="border-border/70 bg-card relative rounded-2xl border p-2 shadow-sm">
              <ImagePlaceholder
                fileName="MONITORING_HERO_STUDENTS.jpg"
                className="aspect-5/4 w-full"
              />

              <div className="bg-brand-navy/95 absolute right-5 bottom-5 left-5 rounded-xl border border-white/20 p-4 text-white backdrop-blur-sm">
                <p className="text-brand-gold text-[10px] font-bold tracking-widest uppercase">
                  Our Approach
                </p>

                <p className="mt-1 text-sm font-semibold sm:text-base">
                  Monitor. Improve. Achieve.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* MONITORING AND PERFORMANCE */}

        <div className="flex flex-col gap-10">
          <SectionHeader
            eyebrow="Our Approach"
            title="A Complete Student Development System"
            description="Every aspect of student development is monitored through structured academic and personal guidance."
          />

          <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-4">
              <FeatureListCard
                title="Student Monitoring System"
                eyebrow="01 / Discipline & Growth"
                points={MONITORING_POINTS}
                variant="navy"
              />
            </div>

            <div className="group flex min-h-70 lg:col-span-4">
              <div className="bg-card border-border/70 flex w-full rounded-2xl border p-2 shadow-sm">
                <ImagePlaceholder
                  fileName="CLASSROOM_STUDENT_WRITING.jpg"
                  className="min-h-70 flex-1 lg:min-h-full"
                />
              </div>
            </div>

            <div className="lg:col-span-4">
              <FeatureListCard
                title="Academic Performance Tracking"
                eyebrow="02 / Assessment & Results"
                points={PERFORMANCE_POINTS}
                variant="red"
              />
            </div>
          </div>
        </div>

        {/* PARENT COMMUNICATION */}

        <div className="flex flex-col gap-10">
          <SectionHeader
            eyebrow="Family Engagement"
            title="A Strong Partnership With Parents"
            description="Parents remain informed, involved and connected with their child's educational journey."
          />

          <ParentCommunication />
        </div>

        {/* STUDENT OUTCOMES */}

        <div className="flex flex-col gap-10">
          <SectionHeader
            eyebrow="The Impact"
            title="Building a Foundation for Success"
            description="A balanced approach to academic excellence, discipline and all-round development."
          />

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
            {OUTCOMES.map((outcome) => (
              <OutcomeCard key={outcome.id} outcome={outcome} />
            ))}
          </div>
        </div>

        {/* BOTTOM BRAND BANNER */}

        <div className="bg-brand-navy rounded-2xl px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
          <div className="flex flex-col items-center justify-center gap-5 text-center sm:flex-row sm:gap-8">
            <div>
              <p className="text-lg font-bold text-white sm:text-xl">
                Students Work with Focus
              </p>
            </div>

            <span className="hidden h-9 w-px bg-white/20 sm:block" />

            <div>
              <p className="text-brand-gold text-lg font-bold sm:text-xl">
                Parents Stay Connected
              </p>
            </div>

            <span className="hidden h-9 w-px bg-white/20 sm:block" />

            <div>
              <p className="text-lg font-bold text-white sm:text-xl">
                Continuous Growth
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
