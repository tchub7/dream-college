import type { Metadata } from "next";
import CourseTabs from "./[...slug]/page";

export const metadata: Metadata = {
  title: "Intermediate Course | Dream Defence Academy",
  description:
    "Explore Intermediate course details, English & Telugu medium groups, features, and highlights.",
};

export default function IntermediateCoursePage() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 pt-24 pb-16 sm:px-6 sm:pt-28 lg:pt-32">
      <div className="mb-8 space-y-2">
        <p className="text-primary font-mono text-xs font-semibold tracking-widest uppercase">
          Courses &amp; Programs
        </p>
        <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
          Intermediate Course
        </h1>
      </div>

      <CourseTabs />
    </section>
  );
}
