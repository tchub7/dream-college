"use client";

import React, { useState, useTransition } from "react";

import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  GraduationCap,
  Loader2,
  Send,
  ShieldCheck,
  UserRound,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { AdmissionFormValues, admissionSchema } from "@/lib/contact";

import { submitAdmissionForm } from "./contact";

// --------------------------------------------------
// FORM CONFIGURATION
// --------------------------------------------------

const INITIAL_VALUES: AdmissionFormValues = {
  studentName: "",
  fatherName: "",
  fatherMobile: "",
  personalMobile: "",
  gender: "male",
  dateOfBirth: "",
  schoolName: "",
  address: "",
  referredBy: "",
  website: "",
};

const STEPS: {
  title: string;
  description: string;
  fields: (keyof AdmissionFormValues)[];
  icon: React.ElementType;
}[] = [
  {
    title: "Student Details",
    description: "Personal information",
    fields: ["studentName", "gender", "dateOfBirth"],
    icon: UserRound,
  },
  {
    title: "Contact Details",
    description: "Parent and contact information",
    fields: ["fatherName", "fatherMobile", "personalMobile"],
    icon: Users,
  },
  {
    title: "Academic Details",
    description: "Education and address",
    fields: ["schoolName", "address", "referredBy"],
    icon: BookOpen,
  },
];

// --------------------------------------------------
// REUSABLE FIELD ERROR
// --------------------------------------------------

function FieldError({ message }: { message?: string }) {
  if (!message) return null;

  return (
    <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
      {message}
    </p>
  );
}

// --------------------------------------------------
// MAIN COMPONENT
// --------------------------------------------------

export default function AdmissionPage() {
  const [values, setValues] = useState<AdmissionFormValues>(INITIAL_VALUES);

  const [errors, setErrors] = useState<
    Partial<Record<keyof AdmissionFormValues, string>>
  >({});

  const [currentStep, setCurrentStep] = useState(0);

  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
    whatsappUrl?: string;
  } | null>(null);

  const [isPending, startTransition] = useTransition();

  // --------------------------------------------------
  // FIELD UPDATE
  // --------------------------------------------------

  function setField<K extends keyof AdmissionFormValues>(
    key: K,
    value: AdmissionFormValues[K],
  ) {
    setValues((previous) => ({
      ...previous,
      [key]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [key]: undefined,
    }));
  }

  // --------------------------------------------------
  // DYNAMIC VALIDATION
  // --------------------------------------------------

  const validation = admissionSchema.safeParse(values);

  const validationIssues = validation.success ? [] : validation.error.issues;

  // Check which steps are completely valid.
  const stepComplete = STEPS.map((step) => {
    return !validationIssues.some((issue) =>
      step.fields.includes(issue.path[0] as keyof AdmissionFormValues),
    );
  });

  // Only count consecutive completed steps.
  // This prevents the progress bar from jumping ahead.
  let completedPrefix = 0;

  for (const complete of stepComplete) {
    if (!complete) break;
    completedPrefix++;
  }

  const progressPercent = Math.min(
    100,
    (completedPrefix / (STEPS.length - 1)) * 100,
  );

  // --------------------------------------------------
  // VALIDATE CURRENT STEP
  // --------------------------------------------------

  function validateCurrentStep() {
    const parsed = admissionSchema.safeParse(values);

    if (parsed.success) {
      return true;
    }

    const currentFields = STEPS[currentStep].fields;

    const currentIssues = parsed.error.issues.filter((issue) =>
      currentFields.includes(issue.path[0] as keyof AdmissionFormValues),
    );

    if (currentIssues.length === 0) {
      return true;
    }

    const nextErrors: Partial<Record<keyof AdmissionFormValues, string>> = {};

    for (const issue of currentIssues) {
      const field = issue.path[0] as keyof AdmissionFormValues | undefined;

      if (field && !nextErrors[field]) {
        nextErrors[field] = issue.message;
      }
    }

    setErrors((previous) => ({
      ...previous,
      ...nextErrors,
    }));

    return false;
  }

  // --------------------------------------------------
  // NEXT STEP
  // --------------------------------------------------

  function handleNext() {
    if (!validateCurrentStep()) return;

    setCurrentStep((previous) => Math.min(previous + 1, STEPS.length - 1));
  }

  function handlePrevious() {
    setCurrentStep((previous) => Math.max(previous - 1, 0));
  }

  // --------------------------------------------------
  // FINAL SUBMISSION
  // --------------------------------------------------

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setFeedback(null);

    const parsed = admissionSchema.safeParse(values);

    if (!parsed.success) {
      const nextErrors: Partial<Record<keyof AdmissionFormValues, string>> = {};

      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof AdmissionFormValues | undefined;

        if (field && !nextErrors[field]) {
          nextErrors[field] = issue.message;
        }
      }

      setErrors(nextErrors);

      const firstInvalidStep = STEPS.findIndex((step) =>
        parsed.error.issues.some((issue) =>
          step.fields.includes(issue.path[0] as keyof AdmissionFormValues),
        ),
      );

      if (firstInvalidStep !== -1) {
        setCurrentStep(firstInvalidStep);
      }

      return;
    }

    startTransition(async () => {
      try {
        const response = await submitAdmissionForm(parsed.data);

        if (!response.success) {
          setErrors(response.errors ?? {});

          setFeedback({
            type: "error",
            message: response.message,
          });

          return;
        }

        setErrors({});

        setFeedback({
          type: "success",
          message: response.message,
          whatsappUrl: response.whatsappUrl,
        });

        if (response.whatsappUrl) {
          window.open(response.whatsappUrl, "_blank", "noopener,noreferrer");
        }
      } catch {
        setFeedback({
          type: "error",
          message: "Something went wrong. Please try again.",
        });
      }
    });
  }

  // --------------------------------------------------
  // INPUT STYLES
  // --------------------------------------------------

  const inputClass = `
    h-12 rounded-xl
    border-border bg-background
    text-foreground
    placeholder:text-muted-foreground
    focus-visible:ring-2
    focus-visible:ring-ring/30
    transition-all
  `;

  const labelClass = `
    text-sm font-semibold text-foreground
  `;

  const activeStep = STEPS[currentStep];

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  const COPYRIGHT_YEAR = 2026;

  return (
    <main className="bg-background text-foreground min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* PAGE HEADER */}

        <div className="border-border mb-12 flex flex-wrap items-center justify-between gap-5 border-b pb-8">
          <div>
            <p className="text-xl font-black tracking-tight">
              DREAM
              <span className="text-yellow-500"> DEFENCE</span>
              <span className="text-brand-blue-500">.</span>
            </p>

            <p className="text-muted-foreground mt-1 text-xs tracking-widest uppercase">
              Academy of Excellence
            </p>
          </div>

          <div className="border-border text-muted-foreground flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium">
            <ShieldCheck className="text-brand-blue-500 size-4" />
            Secure Admission Portal
          </div>
        </div>

        {/* MAIN LAYOUT */}

        <div className="grid items-start gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          {/* LEFT SIDE */}

          <section className="lg:sticky lg:top-12">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-yellow-500/10 px-4 py-2 text-xs font-bold tracking-widest text-yellow-600 uppercase dark:text-yellow-400">
              <span className="size-2 animate-pulse rounded-full bg-yellow-500" />
              Admissions Open
            </p>

            <h1 className="text-4xl leading-tight font-black tracking-tight sm:text-5xl">
              Your Dream.
              <br />
              Our
              <span className="text-yellow-500"> Mission.</span>
            </h1>

            <div className="bg-brand-blue-600 mt-6 h-1 w-20 rounded-full" />

            <p className="text-muted-foreground mt-7 max-w-lg text-base leading-8">
              Take your first step towards a career in the Indian Armed Forces.
              Join Dream Defence Academy and build your future with discipline,
              confidence and determination.
            </p>

            <div className="mt-12 space-y-8">
              {[
                {
                  icon: GraduationCap,
                  title: "Expert Faculty",
                  description: "Learn from experienced defence educators.",
                },
                {
                  icon: BookOpen,
                  title: "Quality Education",
                  description:
                    "Structured academic and competitive preparation.",
                },
                {
                  icon: ShieldCheck,
                  title: "Holistic Development",
                  description: "Build discipline, confidence and leadership.",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="border-brand-blue-500/20 bg-brand-blue-500/10 flex size-12 shrink-0 items-center justify-center rounded-xl border">
                      <Icon className="text-brand-blue-500 size-5" />
                    </div>

                    <div>
                      <h3 className="font-bold">{item.title}</h3>

                      <p className="text-muted-foreground mt-1 text-sm">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* FORM CARD */}

          <section className="border-border bg-card overflow-hidden rounded-2xl border shadow-xl shadow-black/5">
            {/* FORM HEADER */}

            <div className="bg-brand-blue-950 px-6 py-8 text-white sm:px-9">
              <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-yellow-500 text-black">
                <GraduationCap className="size-6" />
              </div>

              <p className="text-xs font-bold tracking-[0.2em] text-yellow-400 uppercase">
                Start Your Journey
              </p>

              <h2 className="mt-3 text-2xl font-black sm:text-3xl">
                Admission Application
              </h2>

              <p className="mt-3 max-w-lg text-sm leading-6 text-blue-100/70">
                Complete each section to submit your admission application.
              </p>

              {/* DYNAMIC HORIZONTAL PROGRESS */}

              <div className="mt-8">
                <div className="mb-3 flex justify-between text-xs">
                  <span className="text-blue-100/70">Application Progress</span>

                  <span className="font-bold text-yellow-400">
                    {Math.round(progressPercent)}%
                  </span>
                </div>

                <div
                  className="h-1.5 overflow-hidden rounded-full bg-white/20"
                  role="progressbar"
                  aria-label="Application completion"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(progressPercent)}
                >
                  <div
                    className="h-full rounded-full bg-yellow-400 transition-all duration-500 ease-out"
                    style={{
                      width: `${progressPercent}%`,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* FORM CONTENT */}

            <form
              onSubmit={handleSubmit}
              noValidate
              className="grid md:grid-cols-[190px_minmax(0,1fr)]"
            >
              {/* HONEYPOT */}

              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={values.website ?? ""}
                onChange={(event) => setField("website", event.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              {/* VERTICAL PROGRESS SIDEBAR */}

              <aside className="border-border bg-muted/30 border-b p-6 md:border-r md:border-b-0 md:p-5">
                <div className="mb-7">
                  <p className="text-muted-foreground text-xs font-bold tracking-widest uppercase">
                    Your Application
                  </p>

                  <p className="mt-2 text-sm font-semibold">
                    Step {currentStep + 1} of {STEPS.length}
                  </p>
                </div>

                {/* Vertical Progress Track */}

                <div className="relative">
                  {/* Background Line */}

                  <div className="bg-border absolute top-5 bottom-9 left-[19px] w-0.5" />

                  {/* Dynamic Filled Line */}

                  <div
                    className="bg-brand-blue-600 absolute top-5 left-[19px] w-0.5 transition-all duration-700 ease-in-out"
                    style={{
                      height: `${progressPercent}%`,
                      maxHeight: "calc(100% - 56px)",
                    }}
                  />

                  <ol className="relative flex flex-col gap-8">
                    {STEPS.map((step, index) => {
                      const Icon = step.icon;

                      const isActive = currentStep === index;

                      const isComplete = stepComplete[index];

                      const isAccessible = index <= currentStep;

                      return (
                        <li key={step.title}>
                          <button
                            type="button"
                            disabled={!isAccessible}
                            onClick={() => setCurrentStep(index)}
                            aria-current={isActive ? "step" : undefined}
                            className="group flex w-full items-start gap-3 text-left disabled:cursor-not-allowed"
                          >
                            {/* Step Circle */}

                            <span
                              className={`relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                                isComplete
                                  ? "border-brand-blue-600 bg-brand-blue-600 text-white"
                                  : isActive
                                    ? "border-brand-blue-600 bg-background text-brand-blue-600 ring-brand-blue-500/10 ring-4"
                                    : "border-border bg-background text-muted-foreground"
                              } `}
                            >
                              {isComplete ? (
                                <Check className="size-5" />
                              ) : (
                                <Icon className="size-4" />
                              )}
                            </span>

                            {/* Step Text */}

                            <span className="min-w-0 pt-1">
                              <span
                                className={`block text-xs font-bold transition-colors ${
                                  isActive
                                    ? "text-brand-blue-600 dark:text-brand-blue-400"
                                    : isComplete
                                      ? "text-foreground"
                                      : "text-muted-foreground"
                                } `}
                              >
                                {step.title}
                              </span>

                              <span className="text-muted-foreground mt-1 hidden text-[11px] leading-4 sm:block">
                                {isComplete
                                  ? "Completed"
                                  : isActive
                                    ? "In progress"
                                    : "Upcoming"}
                              </span>
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                </div>

                <div className="border-border mt-10 hidden rounded-xl border p-3 md:block">
                  <ShieldCheck className="text-brand-blue-500 mb-2 size-5" />

                  <p className="text-muted-foreground text-xs leading-5">
                    Your information is used for admission processing and
                    communication.
                  </p>
                </div>
              </aside>

              {/* FORM FIELDS */}

              <div className="min-w-0 p-6 sm:p-9">
                {/* STEP HEADER */}

                <div className="mb-8">
                  <p className="text-xs font-bold tracking-widest text-yellow-600 uppercase dark:text-yellow-400">
                    Section 0{currentStep + 1}
                  </p>

                  <h3 className="text-foreground mt-2 text-xl font-black sm:text-2xl">
                    {activeStep.title}
                  </h3>

                  <p className="text-muted-foreground mt-2 text-sm">
                    {activeStep.description}
                  </p>

                  {stepComplete[currentStep] && (
                    <p className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-green-600 dark:text-green-400">
                      <CheckCircle2 className="size-4" />
                      All required fields completed
                    </p>
                  )}
                </div>

                {/* STEP 1: STUDENT DETAILS */}

                {currentStep === 0 && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="studentName" className={labelClass}>
                        Student Full Name *
                      </Label>

                      <Input
                        id="studentName"
                        placeholder="Enter student's full name"
                        value={values.studentName}
                        onChange={(e) =>
                          setField("studentName", e.target.value)
                        }
                        className={inputClass}
                        aria-invalid={Boolean(errors.studentName)}
                        disabled={isPending}
                      />

                      <FieldError message={errors.studentName} />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="dateOfBirth" className={labelClass}>
                        Date of Birth *
                      </Label>

                      <Input
                        id="dateOfBirth"
                        type="date"
                        value={values.dateOfBirth}
                        onChange={(e) =>
                          setField("dateOfBirth", e.target.value)
                        }
                        className={inputClass}
                        aria-invalid={Boolean(errors.dateOfBirth)}
                        disabled={isPending}
                      />

                      <FieldError message={errors.dateOfBirth} />
                    </div>

                    <div className="space-y-3">
                      <Label className={labelClass}>Gender *</Label>

                      <div className="flex flex-wrap gap-3">
                        {(["male", "female"] as const).map((gender) => (
                          <label
                            key={gender}
                            className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-5 text-sm font-semibold capitalize transition-all ${
                              values.gender === gender
                                ? "border-brand-blue-600 bg-brand-blue-500/10 text-brand-blue-700 dark:text-brand-blue-300"
                                : "border-border text-muted-foreground hover:border-brand-blue-500"
                            } `}
                          >
                            <input
                              type="radio"
                              name="gender"
                              value={gender}
                              checked={values.gender === gender}
                              onChange={() => setField("gender", gender)}
                              disabled={isPending}
                              className="size-4 accent-blue-600"
                            />

                            {gender}
                          </label>
                        ))}
                      </div>

                      <FieldError message={errors.gender} />
                    </div>
                  </div>
                )}

                {/* STEP 2: CONTACT DETAILS */}

                {currentStep === 1 && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="fatherName" className={labelClass}>
                        Father&apos;s Full Name *
                      </Label>

                      <Input
                        id="fatherName"
                        placeholder="Enter father's full name"
                        value={values.fatherName}
                        onChange={(e) => setField("fatherName", e.target.value)}
                        className={inputClass}
                        aria-invalid={Boolean(errors.fatherName)}
                        disabled={isPending}
                      />

                      <FieldError message={errors.fatherName} />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="fatherMobile" className={labelClass}>
                        Father&apos;s Mobile Number *
                      </Label>

                      <Input
                        id="fatherMobile"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        placeholder="10-digit mobile number"
                        value={values.fatherMobile}
                        onChange={(e) =>
                          setField(
                            "fatherMobile",
                            e.target.value.replace(/\D/g, ""),
                          )
                        }
                        className={inputClass}
                        aria-invalid={Boolean(errors.fatherMobile)}
                        disabled={isPending}
                      />

                      <FieldError message={errors.fatherMobile} />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="personalMobile" className={labelClass}>
                        Student Mobile Number *
                      </Label>

                      <Input
                        id="personalMobile"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        placeholder="10-digit mobile number"
                        value={values.personalMobile}
                        onChange={(e) =>
                          setField(
                            "personalMobile",
                            e.target.value.replace(/\D/g, ""),
                          )
                        }
                        className={inputClass}
                        aria-invalid={Boolean(errors.personalMobile)}
                        disabled={isPending}
                      />

                      <FieldError message={errors.personalMobile} />
                    </div>
                  </div>
                )}

                {/* STEP 3: ACADEMIC DETAILS */}

                {currentStep === 2 && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="schoolName" className={labelClass}>
                        School / College Name *
                      </Label>

                      <Input
                        id="schoolName"
                        placeholder="Enter school or college name"
                        value={values.schoolName}
                        onChange={(e) => setField("schoolName", e.target.value)}
                        className={inputClass}
                        aria-invalid={Boolean(errors.schoolName)}
                        disabled={isPending}
                      />

                      <FieldError message={errors.schoolName} />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address" className={labelClass}>
                        Residential Address *
                      </Label>

                      <Textarea
                        id="address"
                        rows={4}
                        placeholder="Enter your complete residential address"
                        value={values.address}
                        onChange={(e) => setField("address", e.target.value)}
                        className="border-border bg-background text-foreground placeholder:text-muted-foreground focus-visible:ring-ring/30 min-h-28 resize-y rounded-xl focus-visible:ring-2"
                        aria-invalid={Boolean(errors.address)}
                        disabled={isPending}
                      />

                      <FieldError message={errors.address} />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="referredBy" className={labelClass}>
                        Referred By
                        <span className="text-muted-foreground ml-2 text-xs font-normal">
                          (Optional)
                        </span>
                      </Label>

                      <Input
                        id="referredBy"
                        placeholder="Friend, relative or other reference"
                        value={values.referredBy ?? ""}
                        onChange={(e) => setField("referredBy", e.target.value)}
                        className={inputClass}
                        aria-invalid={Boolean(errors.referredBy)}
                        disabled={isPending}
                      />

                      <FieldError message={errors.referredBy} />
                    </div>
                  </div>
                )}

                {/* FEEDBACK */}

                {feedback && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`mt-7 rounded-xl border p-4 text-sm ${
                      feedback.type === "success"
                        ? "border-green-500/30 bg-green-500/10 text-green-700 dark:text-green-300"
                        : "border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 size-5 shrink-0" />

                      <div>
                        <p className="font-bold">
                          {feedback.type === "success"
                            ? "Application Submitted"
                            : "Submission Failed"}
                        </p>

                        <p className="mt-1">{feedback.message}</p>

                        {feedback.whatsappUrl && (
                          <a
                            href={feedback.whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 inline-flex font-semibold underline"
                          >
                            Open WhatsApp Inquiry
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* ACTION BUTTONS */}

                <div className="border-border mt-10 flex flex-wrap items-center justify-between gap-4 border-t pt-6">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handlePrevious}
                    disabled={currentStep === 0 || isPending}
                    className="h-12 rounded-xl px-5"
                  >
                    <ArrowLeft className="mr-2 size-4" />
                    Previous
                  </Button>

                  {currentStep < STEPS.length - 1 ? (
                    <Button
                      type="button"
                      onClick={handleNext}
                      disabled={isPending}
                      className="bg-brand-blue-700 hover:bg-brand-blue-800 h-12 rounded-xl px-7 font-bold text-white"
                    >
                      Continue
                      <ArrowRight className="ml-2 size-4" />
                    </Button>
                  ) : (
                    <Button
                      type="submit"
                      disabled={isPending}
                      className="bg-brand-blue-700 hover:bg-brand-blue-800 h-12 rounded-xl px-7 font-bold text-white"
                    >
                      {isPending ? (
                        <>
                          <Loader2 className="mr-2 size-4 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          <Send className="mr-2 size-4 text-yellow-400" />
                          Submit Application
                        </>
                      )}
                    </Button>
                  )}
                </div>

                <p className="text-muted-foreground mt-5 text-center text-xs leading-5">
                  Your information is securely handled for admission enquiry and
                  communication.
                </p>
              </div>
            </form>
          </section>
        </div>

        {/* COPYRIGHT */}

        <div className="border-border text-muted-foreground mt-16 border-t pt-7 text-center text-xs">
          © {COPYRIGHT_YEAR} Dream Defence Academy. All rights reserved.
        </div>
      </div>
    </main>
  );
}
