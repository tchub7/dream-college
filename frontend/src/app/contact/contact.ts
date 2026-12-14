"use server";

import { AdmissionFormValues, admissionSchema } from "@/lib/contact";

export type AdmissionActionState = {
  success: boolean;
  message: string;
  whatsappUrl?: string;
  errors?: Partial<Record<keyof AdmissionFormValues, string>>;
};

export async function submitAdmissionForm(
  rawData: unknown,
): Promise<AdmissionActionState> {
  const parsed = admissionSchema.safeParse(rawData);

  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof AdmissionFormValues, string>> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as keyof AdmissionFormValues | undefined;
      if (field && !fieldErrors[field]) {
        fieldErrors[field] = issue.message;
      }
    }

    return {
      success: false,
      message: "Please check and fix the highlighted fields.",
      errors: fieldErrors,
    };
  }

  if (parsed.data.website) {
    return {
      success: true,
      message: "Application recorded.",
    };
  }

  const d = parsed.data;
  const summaryText = [
    "*Dream Defence Admission Inquiry*",
    `Student: ${d.studentName}`,
    `Father: ${d.fatherName}`,
    `Father Mobile: +91 ${d.fatherMobile}`,
    `Personal Mobile: +91 ${d.personalMobile}`,
    `Gender: ${d.gender.toUpperCase()}`,
    `DOB: ${d.dateOfBirth}`,
    `School/College: ${d.schoolName}`,
    `Address: ${d.address}`,
    d.referredBy ? `Referred By: ${d.referredBy}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  // Replace 919876543210 with Dream Defence Academy admissions WhatsApp number
  const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(summaryText)}`;

  return {
    success: true,
    message:
      "Details validated! Click below or wait a moment to open WhatsApp with your admission summary.",
    whatsappUrl,
  };
}
