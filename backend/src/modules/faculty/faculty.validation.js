
import { z } from "zod";

// Faculty creation validation
export const createFacultySchema = z.object({
  body: z.object({
    faculty_id: z
      .string()
      .trim()
      .min(1, "Faculty ID is required")
      .max(20, "Faculty ID cannot exceed 20 characters"),

    faculty_user_id: z
      .string()
      .trim()
      .min(1, "Faculty user ID is required")
      .max(10, "Faculty user ID cannot exceed 10 characters"),

    faculty_name: z
      .string()
      .trim()
      .min(1, "Faculty name is required")
      .max(30, "Faculty name cannot exceed 30 characters"),
  }).strict(),
});

// Faculty update validation
export const updateFacultySchema = z.object({
  body: z.object({
    faculty_id: z
      .string()
      .trim()
      .min(1, "Faculty ID is required")
      .max(20, "Faculty ID cannot exceed 20 characters")
      .optional(),

    faculty_user_id: z
      .string()
      .trim()
      .min(1, "Faculty user ID is required")
      .max(50, "Faculty user ID cannot exceed 50 characters")
      .optional(),

    faculty_name: z
      .string()
      .trim()
      .min(1, "Faculty name is required")
      .max(100, "Faculty name cannot exceed 100 characters")
      .optional(),
  })
    .strict()
    .refine(
      (data) => Object.keys(data).length > 0,
      "At least one field is required for update"
    ),
});

// MongoDB ObjectId validation
export const facultyIdSchema = z.object({
  params: z.object({
    id: z.string().regex(
      /^[a-f\d]{24}$/i,
      "Invalid faculty ID"
    ),
  }),
});
