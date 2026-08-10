import { z } from "zod";

export const studentSchema = z.object({
  firstName: z
    .string()
    .min(1, "First name is required"),

  lastName: z
    .string()
    .min(1, "Last name is required"),

  gender: z.enum(["Male", "Female"], {
    message: "Please select a gender",
  }),

  className: z
    .string()
    .min(1, "Please select a class"),

  status: z.enum(["Active", "Inactive"]),

  guardianName: z
    .string()
    .min(1, "Guardian name is required"),

  guardianPhone: z
    .string()
    .min(1, "Guardian phone is required")
    .regex(/^0\d{9}$/, "Enter a valid 10-digit phone number starting with 0"),
});

export type StudentFormValues = z.infer<typeof studentSchema>;