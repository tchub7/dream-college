"use client";

import React, { useState, useTransition } from "react";
import { CheckCircle2, ExternalLink, Loader2, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { AdmissionFormValues, admissionSchema } from "@/lib/contact";
import { submitAdmissionForm } from "./contact";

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

export default function AdmissionForm() {
  const [values, setValues] = useState<AdmissionFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<
    Partial<Record<keyof AdmissionFormValues, string>>
  >({});
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
    whatsappUrl?: string;
  } | null>(null);
  const [isPending, startTransition] = useTransition();

  function setField<K extends keyof AdmissionFormValues>(
    key: K,
    val: AdmissionFormValues[K],
  ) {
    setValues((prev) => ({ ...prev, [key]: val }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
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
      return;
    }

    startTransition(async () => {
      const res = await submitAdmissionForm(parsed.data);
      if (!res.success) {
        setErrors(res.errors ?? {});
        setFeedback({ type: "error", message: res.message });
        return;
      }

      setErrors({});
      setFeedback({
        type: "success",
        message: res.message,
        whatsappUrl: res.whatsappUrl,
      });
      if (res.whatsappUrl) {
        window.open(res.whatsappUrl, "_blank", "noopener,noreferrer");
      }
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border-border/80 bg-card space-y-4 rounded-2xl border p-6 shadow-sm sm:p-8"
    >
      <div className="mb-2 text-center">
        <p className="text-primary font-mono text-xs font-semibold tracking-widest uppercase">
          Application Form
        </p>
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Dream Defence Admission Form
        </h2>
      </div>

      {/* Honeypot */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={values.website ?? ""}
        onChange={(e) => setField("website", e.target.value)}
        className="hidden"
        aria-hidden="true"
      />

      <div className="space-y-1.5">
        <Label htmlFor="studentName">Student Name *</Label>
        <Input
          id="studentName"
          placeholder="Student Name"
          value={values.studentName}
          onChange={(e) => setField("studentName", e.target.value)}
          aria-invalid={Boolean(errors.studentName)}
          disabled={isPending}
        />
        {errors.studentName && (
          <p className="text-destructive text-xs font-medium">
            {errors.studentName}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="fatherName">Father&apos;s Name *</Label>
        <Input
          id="fatherName"
          placeholder="Father's Name"
          value={values.fatherName}
          onChange={(e) => setField("fatherName", e.target.value)}
          aria-invalid={Boolean(errors.fatherName)}
          disabled={isPending}
        />
        {errors.fatherName && (
          <p className="text-destructive text-xs font-medium">
            {errors.fatherName}
          </p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="fatherMobile">Father&apos;s Mobile Number *</Label>
          <Input
            id="fatherMobile"
            type="tel"
            inputMode="numeric"
            maxLength={10}
            placeholder="Father's Mobile Number"
            value={values.fatherMobile}
            onChange={(e) =>
              setField("fatherMobile", e.target.value.replace(/\D/g, ""))
            }
            aria-invalid={Boolean(errors.fatherMobile)}
            disabled={isPending}
          />
          {errors.fatherMobile && (
            <p className="text-destructive text-xs font-medium">
              {errors.fatherMobile}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="personalMobile">Personal Mobile Number *</Label>
          <Input
            id="personalMobile"
            type="tel"
            inputMode="numeric"
            maxLength={10}
            placeholder="Personal Mobile Number"
            value={values.personalMobile}
            onChange={(e) =>
              setField("personalMobile", e.target.value.replace(/\D/g, ""))
            }
            aria-invalid={Boolean(errors.personalMobile)}
            disabled={isPending}
          />
          {errors.personalMobile && (
            <p className="text-destructive text-xs font-medium">
              {errors.personalMobile}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 sm:items-end">
        <div className="space-y-2">
          <Label>Gender *</Label>
          <div className="flex items-center gap-6 pt-1">
            {(["male", "female"] as const).map((g) => (
              <label
                key={g}
                className="flex cursor-pointer items-center gap-2 text-sm font-medium capitalize"
              >
                <input
                  type="radio"
                  name="gender"
                  value={g}
                  checked={values.gender === g}
                  onChange={() => setField("gender", g)}
                  disabled={isPending}
                  className="accent-primary size-4"
                />
                <span>{g}</span>
              </label>
            ))}
          </div>
          {errors.gender && (
            <p className="text-destructive text-xs font-medium">
              {errors.gender}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="dateOfBirth">Date of Birth *</Label>
          <Input
            id="dateOfBirth"
            type="date"
            value={values.dateOfBirth}
            onChange={(e) => setField("dateOfBirth", e.target.value)}
            aria-invalid={Boolean(errors.dateOfBirth)}
            disabled={isPending}
          />
          {errors.dateOfBirth && (
            <p className="text-destructive text-xs font-medium">
              {errors.dateOfBirth}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="schoolName">School Name *</Label>
        <Input
          id="schoolName"
          placeholder="School Name"
          value={values.schoolName}
          onChange={(e) => setField("schoolName", e.target.value)}
          aria-invalid={Boolean(errors.schoolName)}
          disabled={isPending}
        />
        {errors.schoolName && (
          <p className="text-destructive text-xs font-medium">
            {errors.schoolName}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="address">Address *</Label>
        <Textarea
          id="address"
          rows={3}
          placeholder="Address"
          value={values.address}
          onChange={(e) => setField("address", e.target.value)}
          aria-invalid={Boolean(errors.address)}
          disabled={isPending}
        />
        {errors.address && (
          <p className="text-destructive text-xs font-medium">
            {errors.address}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="referredBy">Referred By</Label>
        <Input
          id="referredBy"
          placeholder="Referred By"
          value={values.referredBy ?? ""}
          onChange={(e) => setField("referredBy", e.target.value)}
          aria-invalid={Boolean(errors.referredBy)}
          disabled={isPending}
        />
        {errors.referredBy && (
          <p className="text-destructive text-xs font-medium">
            {errors.referredBy}
          </p>
        )}
      </div>

      {feedback && (
        <div
          role="status"
          className={
            feedback.type === "success"
              ? "space-y-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-600 dark:text-emerald-400"
              : "border-destructive/30 bg-destructive/10 text-destructive rounded-xl border p-4 text-sm"
          }
        >
          <div className="flex items-start gap-2">
            {feedback.type === "success" && (
              <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
            )}
            <span>{feedback.message}</span>
          </div>
          {feedback.whatsappUrl && (
            <a
              href={feedback.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold underline"
            >
              Open WhatsApp Inquiry <ExternalLink className="size-3.5" />
            </a>
          )}
        </div>
      )}

      <Button
        type="submit"
        size="lg"
        className="w-full bg-emerald-600 text-white hover:bg-emerald-700"
        disabled={isPending}
      >
        {isPending ? (
          <>
            <Loader2 className="mr-2 size-4 animate-spin" />
            Validating & Preparing...
          </>
        ) : (
          <>
            <Send className="mr-2 size-4" />
            Submit &amp; Send WhatsApp
          </>
        )}
      </Button>
    </form>
  );
}
