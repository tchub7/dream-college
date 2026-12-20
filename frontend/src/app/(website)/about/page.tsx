import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  Dumbbell,
  GraduationCap,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Target,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About Us | Dream Defence Academy & Junior College",
  description:
    "Telangana's growing academy for Intermediate + Defence, IIT-JEE, NEET, EAPCET, NDA, CDS, AFCAT, MNS, and physical training in Nagnur, Karimnagar.",
};

const ACADEMIC_TRACKS = [
  {
    title: "Intermediate + Defence",
    subtitle: "Integrated Academic & Foundation Coaching",
    description:
      "Structured junior college academics paired with disciplined defence foundation and physical readiness.",
  },
  {
    title: "IIT-JEE, NEET & EAPCET",
    subtitle: "Competitive Entrance Preparation",
    description:
      "Focused subject mastery, regular practice, and experienced faculty guidance for top entrance exams.",
  },
  {
    title: "Defence & Degree Programs",
    subtitle: "NDA, CDS, AFCAT, MNS & Forces Prep",
    description:
      "Dedicated written exam preparation alongside physical training and structured mentorship.",
  },
];

const KEY_HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: "Experienced Professionals",
    detail:
      "Qualified lecturers and dedicated mentors focused on achieving student goals.",
  },
  {
    icon: Dumbbell,
    title: "Physical & Exam Training",
    detail:
      "Balanced daily discipline combining physical conditioning and structured exam prep.",
  },
  {
    icon: BookOpen,
    title: "Organized Academics",
    detail:
      "Clear subject schedules, guided study support, and consistent progress tracking.",
  },
  {
    icon: GraduationCap,
    title: "Multiple Entry Pathways",
    detail:
      "Support across Inter + Defence, competitive entrance tracks, and Degree+ programs.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-red- mx-auto w-full max-w-6xl space-y-16 px-4 pt-10 pb-16 sm:px-6 sm:pt-20 lg:pt-24 lg:pb-24">
      {/* Hero / Overview */}
      <section className="space-y-6">
        <div className="border-border/70 bg-card/60 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-wider uppercase">
          <Award className="text-primary size-4" />
          <span>Dream Junior College &amp; Defence Academy</span>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 lg:col-span-8">
            <h1 className="text-3xl font-black tracking-tight sm:text-5xl">
              About Dream Defence Academy
            </h1>
            <p className="text-muted-foreground text-base leading-relaxed sm:text-lg">
              We have experienced professionals &amp; we do our best to achieve
              your goal. Recognized as one of Telangana&apos;s fast-growing
              academies, we guide students across IIT-JEE, NEET, EAPCET, NDA,
              CDS, AFCAT, MNS, and Defence career tracks.
            </p>
          </div>

          <div className="border-primary/30 bg-primary/5 rounded-2xl border p-5 lg:col-span-4">
            <p className="text-primary font-mono text-xs font-semibold tracking-widest uppercase">
              Leadership Vision Quote
            </p>
            <blockquote className="mt-2 text-sm leading-relaxed font-medium italic">
              &ldquo;Vision is the art of seeing what is invisible to
              others.&rdquo;
            </blockquote>
            <p className="text-muted-foreground mt-2 text-xs">
              Led by a core team committed to disciplined growth and quality
              teaching[cite: 5].
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="grid gap-6 md:grid-cols-2">
        <div className="border-border/70 bg-card space-y-3 rounded-2xl border p-6 shadow-sm sm:p-8">
          <div className="bg-primary/10 text-primary inline-flex size-10 items-center justify-center rounded-xl">
            <Target className="size-5" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight">Our Mission</h2>
          <p className="text-muted-foreground text-sm leading-relaxed sm:text-base">
            Empowering learners through structured education, personal
            development, and disciplined preparation so every student can build
            a strong academic and defence foundation with confidence[cite: 5].
          </p>
        </div>

        <div className="border-border/70 bg-card space-y-3 rounded-2xl border p-6 shadow-sm sm:p-8">
          <div className="bg-primary/10 text-primary inline-flex size-10 items-center justify-center rounded-xl">
            <Compass className="size-5" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight">Our Vision</h2>
          <p className="text-muted-foreground text-sm leading-relaxed sm:text-base">
            Delivering the best education and qualified teaching in an organized
            campus environment where your children receive the guidance and
            standards they deserve to excel[cite: 5].
          </p>
        </div>
      </section>

      {/* Core Programs / Tracks */}
      <section className="space-y-6">
        <div className="space-y-1.5">
          <p className="text-primary font-mono text-xs font-semibold tracking-widest uppercase">
            Academic &amp; Defence Streams
          </p>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Programs &amp; Exam Preparation
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {ACADEMIC_TRACKS.map((track) => (
            <div
              key={track.title}
              className="border-border/70 bg-card/70 flex flex-col justify-between rounded-2xl border p-6"
            >
              <div className="space-y-2">
                <p className="text-primary text-xs font-semibold">
                  {track.subtitle}
                </p>
                <h3 className="text-xl font-bold">{track.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {track.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Highlights */}
      <section className="space-y-6">
        <div className="space-y-1.5">
          <p className="text-primary font-mono text-xs font-semibold tracking-widest uppercase">
            Why Dream Academy
          </p>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Key Highlights &amp; Training Approach
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {KEY_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={cn(
                  "border-border/70 bg-card space-y-3 rounded-2xl border p-5",
                  "hover:border-primary/40 transition-colors",
                )}
              >
                <Icon className="text-primary size-5" />
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Campus & Admissions CTA */}
      <section className="border-border/70 bg-card/80 rounded-2xl border p-6 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-3 lg:col-span-7">
            <p className="text-primary font-mono text-xs font-semibold tracking-widest uppercase">
              Admissions Open
            </p>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Achieve Your Dream Score &amp; Join Our Academy
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed sm:text-base">
              Visit our campus or reach out to our admissions team for course
              details, batch schedules, and registration guidance[cite: 5].
            </p>

            <div className="text-muted-foreground flex flex-wrap gap-x-6 gap-y-2 pt-2 text-sm">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="text-primary size-4" />
                Nagnur, Karimnagar, Telangana, 505-40[cite: 5]
              </span>
              <span className="inline-flex items-center gap-1.5">
                <PhoneCall className="text-primary size-4" />
                7803-99-6666 / 7803886666[cite: 5]
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <Link
              href="/contact"
              className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex h-11 items-center justify-center gap-2 rounded-xl px-6 text-sm font-semibold shadow-sm transition-all"
            >
              <span>Apply / Contact Us</span>
            </Link>
            <Link
              href="/"
              className="border-border/80 bg-secondary/60 text-secondary-foreground hover:bg-secondary hover:border-primary/40 inline-flex h-11 items-center justify-center rounded-xl border px-6 text-sm font-semibold transition-all"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
