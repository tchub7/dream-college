"use client";

import { useState } from "react";

import { z } from "zod";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";
import { normalizeIndianMobile } from "@/lib/validations/normlize-mobile";

interface LeadCaptureDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  source: "website" | "neet" | "jee" | "army" | "navy" | "airforce";
}

const mobileSchema = z
  .string()
  .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number.");

export default function LeadCaptureDialog({
  open,
  onOpenChange,
  source,
}: LeadCaptureDialogProps) {
  const [mobile, setMobile] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const normalized = normalizeIndianMobile(mobile);

    const result = mobileSchema.safeParse(normalized);

    if (!result.success) {
      setError(result.error.issues[0].message);
      return;
    }

    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/leads`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            mobile: normalized,
            source,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      setSuccess(true);
      setMobile("");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to submit your enquiry.",
      );
    } finally {
      setLoading(false);
    }
  }

  function handleClose(value: boolean) {
    if (!value) {
      setSuccess(false);
      setError("");
      setMobile("");
    }

    onOpenChange(value);
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="rounded-2xl sm:max-w-md">
        {!success ? (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold">
                Let&apos;s Start Your Journey
              </DialogTitle>

              <DialogDescription>
                Enter your mobile number. Our admission team will contact you.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="mobile"
                  className="mb-2 block text-sm font-semibold"
                >
                  Mobile Number
                </label>

                <div className="flex gap-2">
                  <div className="flex items-center rounded-lg border px-3 text-sm font-semibold">
                    +91
                  </div>

                  <Input
                    id="mobile"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    placeholder="Enter mobile number"
                    value={mobile}
                    maxLength={16}
                    onChange={(event) => {
                      setMobile(event.target.value);
                      setError("");
                    }}
                    aria-invalid={Boolean(error)}
                  />
                </div>

                {error && (
                  <p className="mt-2 text-sm text-red-600" role="alert">
                    {error}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="bg-brand-gold text-brand-navy hover:bg-brand-gold-hover h-12 w-full"
              >
                {loading ? "Submitting..." : "Submit Enquiry"}
              </Button>

              <p className="text-center text-xs text-zinc-500">
                Your contact information will only be used for admission
                enquiries.
              </p>
            </form>
          </>
        ) : (
          <div className="py-8 text-center">
            <h3 className="text-xl font-bold text-green-600">Thank You!</h3>

            <p className="mt-3 text-sm text-zinc-500">
              Your enquiry has been submitted successfully.
            </p>

            <Button onClick={() => handleClose(false)} className="mt-6">
              Close
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
