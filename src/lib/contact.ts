import { z } from "zod";

export const GENDER_OPTIONS = ["male", "female"] as const;

const indianMobileSchema = z
  .string()
  .trim()
  .regex(
    /^[6-9]\d{9}$/,
    "Enter a valid 10-digit mobile number starting with 6–9.",
  );

export const admissionSchema = z.object({
  studentName: z
    .string()
    .trim()
    .min(2, "Student name must be at least 2 characters.")
    .max(80, "Student name cannot exceed 80 characters.")
    .regex(/^[a-zA-Z\s.'-]+$/, "Use letters, spaces, dots, or hyphens only."),

  fatherName: z
    .string()
    .trim()
    .min(2, "Father's name must be at least 2 characters.")
    .max(80, "Father's name cannot exceed 80 characters.")
    .regex(/^[a-zA-Z\s.'-]+$/, "Use letters, spaces, dots, or hyphens only."),

  fatherMobile: indianMobileSchema,

  personalMobile: indianMobileSchema,

  gender: z.enum(GENDER_OPTIONS, {
    message: "Please select Male or Female.",
  }),

  dateOfBirth: z
    .string()
    .trim()
    .min(1, "Date of birth is required.")
    .refine((val) => {
      const parsed = new Date(`${val}T00:00:00`);
      if (Number.isNaN(parsed.getTime())) return false;
      const today = new Date();
      today.setHours(23, 59, 59, 999);
      const minDate = new Date("1985-01-01T00:00:00");
      return parsed >= minDate && parsed <= today;
    }, "Enter a valid date of birth (not in the future)."),

  schoolName: z
    .string()
    .trim()
    .min(2, "School / College name must be at least 2 characters.")
    .max(120, "School / College name cannot exceed 120 characters."),

  address: z
    .string()
    .trim()
    .min(10, "Please enter complete address (at least 10 characters).")
    .max(400, "Address cannot exceed 400 characters."),

  referredBy: z
    .string()
    .trim()
    .max(80, "Referred By cannot exceed 80 characters.")
    .optional()
    .or(z.literal("")),

  // Honeypot anti-bot field
  website: z.string().max(0).optional().or(z.literal("")),
});

export type AdmissionFormValues = z.infer<typeof admissionSchema>;
