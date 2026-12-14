"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Dumbbell,
  GraduationCap,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { cn } from "@/lib/utils";

type TabId = "intermediate" | "groups" | "features" | "highlights";

const COURSE_TABS: {
  id: TabId;
  label: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: "intermediate",
    label: "Intermediate",
    badge: "2-Year Program",
    icon: GraduationCap,
  },
  {
    id: "groups",
    label: "Groups (EN & TE)",
    badge: "Bilingual Medium",
    icon: Layers,
  },
  {
    id: "features",
    label: "Course Features",
    badge: "Academic + Defence",
    icon: BookOpen,
  },
  {
    id: "highlights",
    label: "Course Highlights",
    badge: "Key Strengths",
    icon: Sparkles,
  },
];

const GROUP_TRACKS = [
  {
    title: "MPC + Defence / NDA Track",
    mediums: "English & Telugu Medium",
    focus:
      "Mathematics, Physics, Chemistry with defence aptitude & physical prep.",
  },
  {
    title: "BiPC + Medical / Defence Track",
    mediums: "English & Telugu Medium",
    focus:
      "Botany, Zoology, Physics, Chemistry for NEET, MNS & allied pathways.",
  },
  {
    title: "MEC / CEC + Foundation Track",
    mediums: "English & Telugu Medium",
    focus:
      "Commerce, economics & general studies with structured foundation support.",
  },
];

const FEATURE_ITEMS = [
  "Experienced and qualified lecturers for board & competitive concepts",
  "Daily structured timetable balancing classroom study and physical fitness",
  "Regular practice tests, revision support, and individual mentorship",
  "Guidance across Intermediate board exams and defence/entrance pathways",
];

const HIGHLIGHT_CARDS = [
  {
    icon: ShieldCheck,
    title: "Disciplined Campus Routine",
    desc: "Consistent daily schedule designed for focus, accountability, and steady progress.",
  },
  {
    icon: Dumbbell,
    title: "Physical Conditioning",
    desc: "Morning stamina and physical readiness sessions integrated alongside academics.",
  },
  {
    icon: CheckCircle2,
    title: "Medium Flexibility",
    desc: "Clear instruction options for both English and Telugu medium learners.",
  },
];

export default function CourseTabs() {
  const [activeTab, setActiveTab] = useState<TabId>("intermediate");

  return (
    <div className="space-y-6">
      {/* Tab Bar */}
      <div
        role="tablist"
        aria-label="Intermediate Course Sections"
        className="border-border/70 bg-card/60 grid grid-cols-2 gap-2 rounded-2xl border p-2 sm:grid-cols-4"
      >
        {COURSE_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex cursor-pointer flex-col items-start gap-1 rounded-xl px-4 py-3 text-left transition-all",
                isActive
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
              )}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <Icon className="size-4 shrink-0" />
                <span
                  className={cn(
                    "font-mono text-[10px] font-semibold uppercase",
                    isActive ? "text-primary-foreground/85" : "text-primary",
                  )}
                >
                  {tab.badge}
                </span>
              </div>
              <span className="text-sm font-bold">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content Panel */}
      <div className="border-border/70 bg-card rounded-2xl border p-6 shadow-sm sm:p-8">
        {activeTab === "intermediate" && (
          <div className="space-y-5">
            <div className="space-y-2">
              <p className="text-primary font-mono text-xs font-semibold tracking-widest uppercase">
                Overview
              </p>
              <h2 className="text-2xl font-bold tracking-tight">
                Intermediate Course Overview
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed sm:text-base">
                Designed for students transitioning after 10th class who want
                strong Junior College academics combined with structured
                Defence, NDA, and competitive exam preparation.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="border-border/60 bg-background/60 rounded-xl border p-4">
                <p className="text-muted-foreground text-xs font-medium">
                  Eligibility
                </p>
                <p className="mt-1 text-base font-bold">10th Class Passed</p>
              </div>
              <div className="border-border/60 bg-background/60 rounded-xl border p-4">
                <p className="text-muted-foreground text-xs font-medium">
                  Mediums Offered
                </p>
                <p className="mt-1 text-base font-bold">English &amp; Telugu</p>
              </div>
              <div className="border-border/60 bg-background/60 rounded-xl border p-4">
                <p className="text-muted-foreground text-xs font-medium">
                  Core Focus
                </p>
                <p className="mt-1 text-base font-bold">
                  Board + Defence Foundation
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "groups" && (
          <div className="space-y-5">
            <div className="space-y-1.5">
              <p className="text-primary font-mono text-xs font-semibold tracking-widest uppercase">
                Academic Groups
              </p>
              <h2 className="text-2xl font-bold tracking-tight">
                Groups (English &amp; Telugu Medium)
              </h2>
              <p className="text-muted-foreground text-sm">
                Select a group based on your academic stream and long-term
                career goal.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {GROUP_TRACKS.map((group) => (
                <div
                  key={group.title}
                  className="border-border/70 bg-background/60 flex flex-col justify-between gap-3 rounded-xl border p-4"
                >
                  <div className="space-y-1.5">
                    <span className="bg-primary/10 text-primary inline-block rounded-md px-2 py-0.5 text-xs font-semibold">
                      {group.mediums}
                    </span>
                    <h3 className="text-base font-bold">{group.title}</h3>
                    <p className="text-muted-foreground text-xs leading-relaxed sm:text-sm">
                      {group.focus}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "features" && (
          <div className="space-y-5">
            <div className="space-y-1.5">
              <p className="text-primary font-mono text-xs font-semibold tracking-widest uppercase">
                Program Structure
              </p>
              <h2 className="text-2xl font-bold tracking-tight">
                Course Features
              </h2>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2">
              {FEATURE_ITEMS.map((feat) => (
                <li
                  key={feat}
                  className="border-border/60 bg-background/60 flex items-start gap-3 rounded-xl border p-4 text-sm"
                >
                  <CheckCircle2 className="text-primary mt-0.5 size-4 shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === "highlights" && (
          <div className="space-y-5">
            <div className="space-y-1.5">
              <p className="text-primary font-mono text-xs font-semibold tracking-widest uppercase">
                Why Stand Out
              </p>
              <h2 className="text-2xl font-bold tracking-tight">
                Course Highlights
              </h2>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {HIGHLIGHT_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="border-border/70 bg-background/60 space-y-2.5 rounded-xl border p-4"
                  >
                    <Icon className="text-primary size-5" />
                    <h3 className="text-base font-bold">{card.title}</h3>
                    <p className="text-muted-foreground text-xs leading-relaxed sm:text-sm">
                      {card.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Bottom Action Strip */}
        <div className="border-border/60 mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-5">
          <p className="text-muted-foreground text-xs sm:text-sm">
            Ready to apply or need batch &amp; fee details?
          </p>
          <Link
            href="/contact"
            className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all"
          >
            <span>Proceed to Registration</span>
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
