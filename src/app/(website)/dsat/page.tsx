"use client";

import React from "react";

import {
  CheckCircle2,
  Phone,
  MapPin,
  Globe,
  Mail,
  QrCode,
  ImageIcon,
  Trophy,
  Award,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*                                    TYPES                                   */
/* -------------------------------------------------------------------------- */

interface CampusPreview {
  id: string;
  label: string;
  imageName: string;
}

interface CampusAddress {
  id: string;
  label: string;
  address: string;
}

interface FeatureItem {
  id: string;
  title: string;
}

/* -------------------------------------------------------------------------- */
/*                                    DATA                                    */
/* -------------------------------------------------------------------------- */

const REVISION_PACK_POINTS: string[] = [
  "Full Topic Wise & Subject Wise STATE BOARD Solutions",
  "Free Guess Practice Papers",
  "Most Repeated PYQs In Last 10 Years",
];

const DSAT_POINTS: string[] = [
  "Win up to 50% Scholarship*",
  "Take Test from Anywhere Anytime",
  "Take Test at Our Offline Centres to Win Higher Scholarship",
  "Defence Services : NDA/NA",
];

const PROGRAM_HIGHLIGHTS: string[] = [
  "One Timetable – Covers Both JEE & NDA syllabus",
  "Expert Faculty for IIT–JEE & Defence Mentoring",
  "Weekly MCQ + NDA Pattern Tests",
  "Physical Fitness & Personality Development",
  "Career Guidance for both Engineering & Armed Forces",
  "Aim for IIT or NDA – Success in Either is a Victory!",
];

const CAMPUSES: CampusPreview[] = [
  {
    id: "girls-campus",
    label: "Girls Campus",
    imageName: "CAMPUS_GIRLS_BUILDING.jpg",
  },
  {
    id: "boys-campus",
    label: "Boys Campus",
    imageName: "CAMPUS_BOYS_BUILDING.jpg",
  },
  {
    id: "defence-campus",
    label: "Defence Campus",
    imageName: "CAMPUS_DEFENCE_BUILDING.jpg",
  },
];

const CAMPUS_ADDRESSES: CampusAddress[] = [
  {
    id: "main",
    label: "Main Campus",
    address: "Vavilalapalli, Near Renee Hospital",
  },
  {
    id: "residential",
    label: "Residential Campus",
    address: "Vill. Nagunoor, Karimnagar.",
  },
  {
    id: "defence",
    label: "Defence Campus",
    address: "Beside Varun Motors, Rekurthi, Karimnagar.",
  },
];

const PHONE_NUMBERS: string[] = ["7803 88 6666", "7803 99 6666"];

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
/*                              QR COMPONENT                                  */
/* -------------------------------------------------------------------------- */

function QrPlaceholder({
  fileName,
  label,
}: {
  fileName: string;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="border-border flex size-36 flex-col items-center justify-center gap-2 rounded-xl border bg-white p-3 shadow-sm sm:size-40">
        <QrCode className="text-brand-navy size-14" />

        <span className="text-muted-foreground text-center font-mono text-[9px] break-all">
          {fileName}
        </span>
      </div>

      <span className="text-muted-foreground text-xs font-semibold">
        {label}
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

      <h2 className="font-mona text-2xl leading-tight font-bold tracking-tight sm:text-3xl lg:text-4xl">
        {title}
      </h2>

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
/*                              CAMPUS CARD                                   */
/* -------------------------------------------------------------------------- */

function CampusCard({ campus }: { campus: CampusPreview }) {
  return (
    <article className="group bg-card border-border/70 overflow-hidden rounded-2xl border p-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative">
        <ImagePlaceholder
          fileName={campus.imageName}
          className="aspect-16/10 w-full"
        />

        <span className="bg-brand-navy absolute bottom-3 left-3 rounded-lg px-3 py-1.5 text-xs font-bold text-white">
          {campus.label}
        </span>
      </div>

      <div className="flex items-center justify-between px-3 py-3">
        <h3 className="text-card-foreground text-sm font-bold">
          {campus.label}
        </h3>

        <ArrowUpRight className="text-muted-foreground size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/*                              FEATURE ITEM                                  */
/* -------------------------------------------------------------------------- */

function FeatureItemCard({ title }: FeatureItem) {
  return (
    <li className="flex items-start gap-3">
      <CheckCircle2 className="text-brand-red mt-0.5 size-5 shrink-0" />

      <span className="text-card-foreground text-sm leading-relaxed font-medium">
        {title}
      </span>
    </li>
  );
}

/* -------------------------------------------------------------------------- */
/*                              CONTACT FOOTER                                */
/* -------------------------------------------------------------------------- */

function ContactFooter() {
  return (
    <footer className="bg-brand-navy rounded-2xl p-6 text-white sm:p-8 lg:p-10">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
        {/* PHONE */}

        <div className="flex flex-col gap-4 md:col-span-3">
          <div>
            <span className="text-brand-gold text-xs font-bold tracking-widest uppercase">
              Contact Us
            </span>

            <h3 className="mt-2 text-xl font-bold">Get in Touch</h3>
          </div>

          {PHONE_NUMBERS.map((phone) => (
            <a
              key={phone}
              href={`tel:+91${phone.replace(/\s+/g, "")}`}
              className="group hover:text-brand-gold flex items-center gap-3 text-sm font-semibold transition-colors"
            >
              <Phone className="text-brand-gold size-4 shrink-0" />
              {phone}
            </a>
          ))}
        </div>

        {/* ADDRESSES */}

        <div className="flex flex-col gap-4 border-t border-white/15 pt-6 md:col-span-5 md:border-t-0 md:border-l md:pt-0 md:pl-7">
          <h3 className="text-brand-gold text-xs font-bold tracking-widest uppercase">
            Our Locations
          </h3>

          {CAMPUS_ADDRESSES.map((item) => (
            <div key={item.id} className="flex items-start gap-3">
              <MapPin className="text-brand-gold mt-0.5 size-4 shrink-0" />

              <p className="text-sm leading-relaxed">
                <span className="font-bold">{item.label}</span>

                <span className="text-white/70"> — {item.address}</span>
              </p>
            </div>
          ))}
        </div>

        {/* WEBSITE */}

        <div className="flex flex-col gap-4 border-t border-white/15 pt-6 md:col-span-4 md:border-t-0 md:border-l md:pt-0 md:pl-7">
          <h3 className="text-brand-gold text-xs font-bold tracking-widest uppercase">
            Online Presence
          </h3>

          <a
            href="https://www.dreamdefenceacademy.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-brand-gold flex items-center gap-3 text-sm transition-colors"
          >
            <Globe className="text-brand-gold size-4 shrink-0" />

            <span className="break-all">www.dreamdefenceacademy.com</span>
          </a>

          <a
            href="mailto:dreamacademy111@gmail.com"
            className="hover:text-brand-gold flex items-center gap-3 text-sm transition-colors"
          >
            <Mail className="text-brand-gold size-4 shrink-0" />

            <span className="break-all">dreamacademy111@gmail.com</span>
          </a>
        </div>
      </div>

      <div className="mt-8 border-t border-white/15 pt-5 text-center">
        <p className="text-xs text-white/50">
          Dream Defence Academy & Dream Junior College
        </p>
      </div>
    </footer>
  );
}

/* -------------------------------------------------------------------------- */
/*                               MAIN COMPONENT                               */
/* -------------------------------------------------------------------------- */

export default function DsatAdmissions(): React.JSX.Element {
  return (
    <section
      id="dsat-admissions"
      className="text-foreground relative w-full py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto flex w-11/12 max-w-360 flex-col gap-20 lg:gap-24">
        {/* 01. ADMISSIONS HERO */}

        <div className="border-border/70 bg-card grid grid-cols-1 items-center gap-10 rounded-2xl border p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-12">
          <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
            <span className="text-brand-red text-xs font-bold tracking-[0.2em] uppercase">
              Dream Defence Academy
            </span>

            <h1 className="font-mona mt-4 text-4xl leading-tight font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Shape Your Future.
              <span className="text-brand-red block">Start Today.</span>
            </h1>

            <p className="text-muted-foreground mt-5 max-w-xl text-sm leading-7 sm:text-base">
              Explore opportunities in Intermediate education, Engineering,
              Medical and Defence preparation with dedicated academic guidance
              and student development.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-2 lg:justify-start">
              {["IIT-JEE", "NDA", "NEET", "EAPCET"].map((item) => (
                <span
                  key={item}
                  className="border-border bg-muted/50 rounded-full border px-4 py-2 text-xs font-bold sm:text-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="border-border flex flex-col items-center gap-5 border-t pt-7 text-center lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <span className="bg-brand-red/10 text-brand-red rounded-full px-4 py-1.5 text-xs font-bold tracking-wide uppercase">
              Admissions Open
            </span>

            <h2 className="font-mona text-3xl leading-tight font-bold sm:text-4xl">
              Begin Your
              <span className="text-brand-red block">Next Chapter.</span>
            </h2>

            <div>
              <p className="text-card-foreground text-sm font-bold">
                Intermediate Courses
              </p>

              <p className="text-muted-foreground mt-1 text-sm">
                MPC, BiPC, CEC, MEC
              </p>
            </div>
          </div>
        </div>

        {/* 02. BOARD EXAMS BANNER */}

        <div className="bg-brand-navy relative overflow-hidden rounded-2xl p-7 sm:p-10 lg:p-14">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            <div className="text-center md:col-span-8 md:text-left">
              <span className="text-brand-gold text-xs font-bold tracking-[0.2em] uppercase">
                A Message to Students
              </span>

              <p className="mt-4 text-lg font-medium text-white/80 sm:text-2xl">
                We Wish You
              </p>

              <h2 className="font-mona text-brand-gold mt-1 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                All the Best!
              </h2>

              <span className="bg-brand-red mt-5 inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold text-white sm:text-base">
                For Your 10th Board Exams
                <Sparkles className="size-4" />
              </span>
            </div>

            <div className="flex justify-center md:col-span-4 md:justify-end">
              <div className="border-brand-gold/30 flex size-32 items-center justify-center rounded-2xl border bg-white/5 sm:size-40">
                <Trophy className="text-brand-gold size-16 sm:size-20" />
              </div>
            </div>
          </div>
        </div>

        {/* 03. REVISION PACK */}

        <div className="border-border/70 bg-card grid grid-cols-1 items-center gap-8 rounded-2xl border p-6 shadow-sm sm:p-8 md:grid-cols-12">
          <div className="md:col-span-8">
            <span className="text-brand-red text-xs font-bold tracking-[0.18em] uppercase">
              Exclusive Student Resource
            </span>

            <h2 className="font-mona mt-3 text-2xl leading-tight font-bold sm:text-3xl">
              FREE Last Minute Revision
              <span className="text-brand-red block">& Score Booster Pack</span>
            </h2>

            <p className="text-muted-foreground mt-3 max-w-xl text-sm leading-relaxed">
              Get access to valuable study materials and practice resources for
              your board examinations.
            </p>

            <ul className="mt-6 flex flex-col gap-4">
              {REVISION_PACK_POINTS.map((point) => (
                <FeatureItemCard key={point} title={point} id={point} />
              ))}
            </ul>
          </div>

          <div className="flex justify-center md:col-span-4">
            <QrPlaceholder
              fileName="QR_REVISION_PACK.png"
              label="Scan to Access Free Resources"
            />
          </div>
        </div>

        {/* 04. DSAT SCHOLARSHIP */}

        <div className="flex flex-col gap-10">
          <SectionHeader
            eyebrow="Scholarship Opportunity"
            title="Dream Scholarship Cum Admission Test"
            description="An opportunity for eligible students to demonstrate their potential and qualify for scholarships."
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
            {/* DSAT CARD */}

            <div className="border-border/70 bg-card overflow-hidden rounded-2xl border lg:col-span-7">
              <div className="bg-brand-navy p-6 text-white sm:p-8">
                <span className="text-brand-gold text-xs font-bold tracking-widest uppercase">
                  Scholarship Examination
                </span>

                <h3 className="font-mona mt-2 text-4xl font-black sm:text-5xl">
                  DSAT
                </h3>

                <p className="mt-2 text-sm text-white/70">
                  Dream Scholarship Cum Admission Test
                </p>
              </div>

              <div className="grid grid-cols-1 items-center gap-7 p-6 sm:grid-cols-12 sm:p-8">
                <div className="flex justify-center sm:col-span-5">
                  <QrPlaceholder
                    fileName="QR_DSAT_REGISTER.png"
                    label="Scan to Register"
                  />
                </div>

                <div className="flex flex-col gap-5 sm:col-span-7">
                  <span className="bg-brand-gold/20 text-brand-navy dark:text-brand-gold inline-flex w-fit items-center gap-2 rounded-full px-3 py-2 text-xs font-bold">
                    <Award className="size-4" />
                    For 10th (CBSE / ICSE / SSC)
                  </span>

                  <ul className="flex flex-col gap-3">
                    {DSAT_POINTS.map((point) => (
                      <FeatureItemCard key={point} title={point} id={point} />
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* PROGRAM HIGHLIGHTS */}

            <div className="border-brand-gold/40 bg-brand-gold/10 flex flex-col gap-6 rounded-2xl border p-6 sm:p-8 lg:col-span-5">
              <div>
                <span className="text-brand-red text-xs font-bold tracking-widest uppercase">
                  Our Programs
                </span>

                <h3 className="font-mona mt-2 text-2xl font-bold sm:text-3xl">
                  Program Highlights
                </h3>

                <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
                  An integrated approach to academic learning and defence
                  preparation.
                </p>
              </div>

              <ul className="grid grid-cols-1 gap-5">
                {PROGRAM_HIGHLIGHTS.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3">
                    <CheckCircle2 className="text-brand-red mt-0.5 size-5 shrink-0" />

                    <span className="text-card-foreground text-sm leading-relaxed font-medium">
                      {highlight}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 05. CAMPUS GALLERY */}

        <div className="flex flex-col gap-10">
          <SectionHeader
            eyebrow="Explore Our Campuses"
            title="A Place to Learn, Grow & Succeed"
            description="Explore our dedicated academic, residential and defence training campuses."
          />

          <div className="mb-1 flex items-center justify-center">
            <span className="bg-brand-navy text-brand-gold rounded-full px-5 py-2 text-xs font-bold tracking-wider uppercase sm:text-sm">
              2000+ Jobs Achieved
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CAMPUSES.map((campus) => (
              <CampusCard key={campus.id} campus={campus} />
            ))}
          </div>
        </div>

        {/* 06. CONTACT */}

        <ContactFooter />
      </div>
    </section>
  );
}
