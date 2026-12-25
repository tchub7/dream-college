import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Compass,
  Dumbbell,
  ShieldCheck,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { FORCE_HERO_DATA } from "./ForceData";
import ForceHeroSection from "./ForceHeroSection";

/* -------------------------------------------------------------------------- */
/*                                    DATA                                    */
/* -------------------------------------------------------------------------- */

const PREPARATION_PILLARS = [
  {
    number: "01",
    title: "Academic readiness",
    description:
      "Build strong fundamentals, sharpen reasoning and communication, and understand the examination pattern relevant to your chosen entry.",
    icon: BookOpen,
  },
  {
    number: "02",
    title: "Physical preparedness",
    description:
      "Develop stamina, strength, mobility and healthy daily routines. Train progressively and follow the standards for your specific selection process.",
    icon: Dumbbell,
  },
  {
    number: "03",
    title: "Defence awareness",
    description:
      "Learn about the Indian Army, its responsibilities, service values, current affairs and the official recruitment pathways.",
    icon: Compass,
  },
] as const;

const SERVICE_VALUES = [
  "Responsibility before recognition",
  "Consistency over shortcuts",
  "Discipline in everyday actions",
];

const HERO_HIGHLIGHTS = [
  ["DISCIPLINE", "Build the habit"],
  ["PREPARATION", "Respect the process"],
  ["SERVICE", "Know the purpose"],
] as const;

/* -------------------------------------------------------------------------- */
/*                                 COMPONENT                                  */
/* -------------------------------------------------------------------------- */

export default function IndianArmyPage() {
  return (
    <main className="bg-background text-foreground overflow-x-clip font-sans">
      {/* ================================================================== */}
      {/* STORY 01: RISE WITH HONOUR (HERO + IMAGE 1)                        */}
      {/* ================================================================== */}
      <ForceHeroSection data={FORCE_HERO_DATA.army} />

      {/* ================================================================== */}
      {/* STORY 02: THE UNIFORM EXHIBIT (IMAGE 2)                            */}
      {/* ================================================================== */}
      <section
        id="the-uniform"
        aria-labelledby="uniform-title"
        className="bg-surface border-border border-b px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Image 02 */}
          <div className="relative mx-auto w-full max-w-[520px] lg:col-span-6">
            <div
              aria-hidden="true"
              className="border-brand-gold/40 absolute -inset-2.5 rounded-[1.9rem] border sm:-inset-3"
            />
            <div className="bg-card relative aspect-[3/4] w-full overflow-hidden rounded-[1.5rem] shadow-xl sm:aspect-[4/5]">
              <Image
                src="/images/army/army-uniform-exhibit.webp"
                alt="Display of an Indian Army camouflage uniform in a softly illuminated exhibit"
                fill
                sizes="(max-width: 768px) 92vw, (max-width: 1024px) 70vw, 46vw"
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="from-brand-navy/85 absolute inset-x-0 bottom-0 bg-linear-to-t to-transparent p-5 sm:p-7">
                <span className="text-brand-gold font-mono text-[10px] font-bold tracking-[0.2em] uppercase">
                  02 · More than an outfit
                </span>
                <p className="mt-1.5 text-xl font-bold text-white sm:text-2xl">
                  A symbol of responsibility.
                </p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="mx-auto max-w-xl lg:col-span-6">
            <p className="text-brand-red font-mono text-[10px] font-bold tracking-[0.24em] uppercase sm:text-xs">
              The meaning of service
            </p>
            <h2
              id="uniform-title"
              className="mt-3 text-3xl leading-tight font-black tracking-tight sm:text-4xl lg:text-5xl"
            >
              The uniform is earned through discipline.
            </h2>
            <p className="text-muted-foreground mt-5 text-sm leading-7 sm:text-base sm:leading-8">
              The uniform represents duty, accountability and commitment to the
              nation. The journey towards it asks for patience, steady effort
              and respect for the standards of the profession.
            </p>

            <div className="mt-8 space-y-3.5">
              {SERVICE_VALUES.map((value, index) => (
                <div
                  key={value}
                  className="bg-card border-border flex items-center gap-4 rounded-xl border p-3.5 shadow-xs"
                >
                  <span className="border-brand-gold/70 text-brand-red grid size-8 shrink-0 place-items-center rounded-full border font-mono text-[11px] font-bold">
                    0{index + 1}
                  </span>
                  <p className="text-sm font-semibold sm:text-base">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* STORY 03: THE DREAM DISPLAY (IMAGE 3)                              */}
      {/* ================================================================== */}
      <section
        id="the-dream"
        aria-labelledby="dream-title"
        className="bg-brand-navy px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12 lg:py-28"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Content */}
          <div className="order-2 mx-auto max-w-xl lg:order-1 lg:col-span-6">
            <p className="text-brand-gold font-mono text-[10px] font-bold tracking-[0.24em] uppercase sm:text-xs">
              03 · Where the dream takes shape
            </p>
            <h2
              id="dream-title"
              className="mt-3 text-3xl leading-tight font-black tracking-tight sm:text-4xl lg:text-5xl"
            >
              The journey starts with a decision.
            </h2>
            <p className="mt-5 text-sm leading-7 text-white/70 sm:text-base sm:leading-8">
              Every aspiration needs a plan. Set a clear goal, understand the
              path ahead and give your best to the work in front of you. At
              Dream Defence Academy, let your ambition be matched by purposeful
              preparation.
            </p>

            <blockquote className="border-brand-gold mt-8 border-l-2 pl-5">
              <p className="text-xl leading-snug font-bold tracking-tight text-white sm:text-2xl">
                One dream. One nation. One uniform.
              </p>
              <footer className="text-brand-gold mt-2 font-mono text-[10px] tracking-[0.2em] uppercase">
                Dream Defence Academy
              </footer>
            </blockquote>

            <Link
              href="#preparation"
              className={cn(
                "group mt-8 inline-flex items-center gap-3 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white",
                "hover:border-brand-gold hover:text-brand-gold transition-all duration-300",
              )}
            >
              Explore preparation pillars
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Image 03 */}
          <div className="relative order-1 mx-auto w-full max-w-[480px] lg:order-2 lg:col-span-6">
            <div
              aria-hidden="true"
              className="absolute -inset-2.5 rounded-[1.9rem] border border-white/15 sm:-inset-3"
            />
            <div className="relative aspect-[9/16] max-h-[680px] w-full overflow-hidden rounded-[1.5rem] bg-white/5 shadow-2xl">
              <Image
                src="/images/army/army-dream-display.webp"
                alt="A Dream Defence Academy student looking towards a displayed Army officer uniform"
                fill
                sizes="(max-width: 768px) 92vw, (max-width: 1024px) 65vw, 42vw"
                className="object-cover object-center"
              />
              <div className="from-brand-navy/50 absolute inset-0 bg-linear-to-t via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* PREPARATION PILLARS                                                */}
      {/* ================================================================== */}
      <section
        id="preparation"
        aria-labelledby="preparation-title"
        className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-brand-red font-mono text-[10px] font-bold tracking-[0.24em] uppercase sm:text-xs">
              The foundation
            </p>
            <h2
              id="preparation-title"
              className="mt-3 text-3xl leading-tight font-black tracking-tight sm:text-4xl lg:text-5xl"
            >
              Build the habits behind the ambition.
            </h2>
            <p className="text-muted-foreground mx-auto mt-4 max-w-2xl text-sm leading-7 sm:text-base">
              A balanced preparation journey is more than studying. It brings
              together knowledge, physical readiness and a clear understanding
              of the responsibilities of service.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3 lg:mt-14 lg:gap-6">
            {PREPARATION_PILLARS.map((pillar) => {
              const Icon = pillar.icon;

              return (
                <article
                  key={pillar.number}
                  className={cn(
                    "group bg-card border-border relative overflow-hidden rounded-2xl border p-6 sm:p-7",
                    "hover:border-brand-gold/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg",
                  )}
                >
                  <div className="flex items-start justify-between">
                    <span className="bg-brand-navy text-brand-gold grid size-12 place-items-center rounded-xl">
                      <Icon className="size-5" strokeWidth={1.8} />
                    </span>
                    <span className="text-muted-foreground/60 font-mono text-xs font-bold tracking-widest">
                      {pillar.number}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold tracking-tight">
                    {pillar.title}
                  </h3>
                  <p className="text-muted-foreground mt-3 text-sm leading-7">
                    {pillar.description}
                  </p>
                  <span className="from-brand-red via-brand-gold absolute right-0 bottom-0 left-0 h-0.5 origin-left scale-x-0 bg-linear-to-r to-transparent transition-transform duration-500 group-hover:scale-x-100" />
                </article>
              );
            })}
          </div>

          <p className="text-muted-foreground mx-auto mt-7 max-w-4xl text-center text-xs leading-6">
            Entry routes, eligibility, examinations and physical standards vary.
            Always verify the latest requirements through official Indian Army
            recruitment notifications.
          </p>
        </div>
      </section>

      {/* FINAL NOTE */}
      <section className="border-border bg-background border-t px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p className="text-sm font-semibold">
            Dream Defence Academy
            <span className="text-brand-red mx-2">/</span>
            Indian Army Aspirant Journey
          </p>
          <p className="text-muted-foreground text-xs leading-6">
            Follow official Indian Army channels for recruitment updates and
            eligibility details.
          </p>
        </div>
      </section>
    </main>
  );
}
