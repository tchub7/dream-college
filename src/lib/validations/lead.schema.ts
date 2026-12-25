import { z } from "zod";
import { normalizeIndianMobile } from "./normlize-mobile";

export const leadSchema = z.object({
  mobile: z
    .string()
    .transform(normalizeIndianMobile)
    .pipe(
      z
        .string()
        .regex(
          /^[6-9]\d{9}$/,
          "Please enter a valid 10-digit Indian mobile number.",
        ),
    ),

  source: z.enum(["website", "neet", "jee", "army", "navy", "airforce"]),
});

export type LeadInput = z.infer<typeof leadSchema>;
