import type { Metadata } from "next";
import {
  AlertCircle,
  CheckCircle2,
  GraduationCap,
  LifeBuoy,
} from "lucide-react";
import AdmissionForm from "./AdmissionForm";

export const metadata: Metadata = {
  title: "Online Registration | Dream Defence Academy",
  description:
    "Dream Defence Admission Form, registration guidelines, eligibility tracks, and step-by-step admission process.",
};

const ADMISSION_STEPS = [
  {
    step: "1",
    title: "Fill Online form",
    desc: "Enter student details and select your course.",
  },
  {
    step: "2",
    title: "Submit & verify",
    desc: "Details verified by our admissions team.",
  },
  {
    step: "3",
    title: "Download Hall Ticket",
    desc: "Applicable for D-SAT applicants.",
  },
  {
    step: "4",
    title: "Attend Test/ Counseling",
    desc: "Visit Campus as scheduled.",
  },
  {
    step: "5",
    title: "Confirm Admission",
    desc: "Submit documents and secure your seat.",
  },
];

const ELIGIBILITY_TRACKS = [
  "10th → Inter + Defence",
  "11th & 12th Lateral Entry",
  "Degree+ Defence Programs",
];

export default function ContactRegistrationPage() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 pt-24 pb-12 sm:px-6 sm:pt-28 lg:py-16 lg:pt-32">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left Column: Online Registration Info & Process */}
        <div className="space-y-8 lg:col-span-6">
          <div className="space-y-3">
            <h1 className="text-primary text-3xl font-bold tracking-tight sm:text-4xl">
              Online Registration
            </h1>
            <div className="border-primary/30 bg-primary/5 flex items-start gap-2.5 rounded-xl border p-3.5 text-sm">
              <AlertCircle className="text-primary mt-0.5 size-4 shrink-0" />
              <p className="font-medium">
                Please Note: Registration fee is{" "}
                <span className="font-bold">5000</span> (Registration fee is non
                refundable).
              </p>
            </div>
          </div>

          {/* 5 Steps */}
          <ol className="space-y-3">
            {ADMISSION_STEPS.map((item) => (
              <li
                key={item.step}
                className="border-border/70 bg-card/60 flex items-start gap-3.5 rounded-xl border p-3.5"
              >
                <span className="bg-primary text-primary-foreground flex size-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold">
                  {item.step}
                </span>
                <div className="text-sm">
                  <span className="font-semibold">{item.title}: </span>
                  <span className="text-muted-foreground">{item.desc}</span>
                </div>
              </li>
            ))}
          </ol>

          {/* Who can Apply */}
          <div className="border-border/70 bg-card/60 space-y-3 rounded-xl border p-5">
            <div className="flex items-center gap-2">
              <GraduationCap className="text-primary size-5" />
              <h2 className="text-lg font-semibold">Who can Apply?</h2>
            </div>
            <ul className="space-y-2 text-sm">
              {ELIGIBILITY_TRACKS.map((track) => (
                <li key={track} className="flex items-center gap-2.5">
                  <CheckCircle2 className="text-primary size-4 shrink-0" />
                  <span>{track}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Need Help */}
          <div className="border-border/70 bg-muted/40 flex items-start gap-3 rounded-xl border p-4 text-sm">
            <LifeBuoy className="text-primary mt-0.5 size-5 shrink-0" />
            <div>
              <span className="font-semibold">Need Help? </span>
              <span className="text-muted-foreground">
                Our team is Here to guide you at every step
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Validated Admission Form */}
        <div className="lg:col-span-6">
          <AdmissionForm />
        </div>
      </div>
    </section>
  );
}
