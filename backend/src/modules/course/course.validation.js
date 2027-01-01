import { z } from "zod";

// Course creation validation
export const createCourseSchema = z.object({
  body: z.object({
    course_code: z
      .string()
      .trim()
      .min(1, "Course code is required")
      .max(10, "Course code cannot exceed 10 characters"),

    course_name: z
      .string()
      .trim()
      .min(1, "Course name is required")
      .max(30, "Course name cannot exceed 30 characters"),
  }).strict(),
});

// Course update validation
export const updateCourseSchema = z.object({
  body: z.object({
    course_code: z
      .string()
      .trim()
      .min(1, "Course code is required")
      .max(10, "Course code cannot exceed 10 characters")
      .optional(),

    course_name: z
      .string()
      .trim()
      .min(1, "Course name is required")
      .max(30, "Course name cannot exceed 30 characters")
      .optional(),
  })
    .strict()
    .refine(
      (data) => Object.keys(data).length > 0,
      "At least one field is required for update"
    ),
});

// MongoDB ObjectId validation
export const courseIdSchema = z.object({
  params: z.object({
    id: z.string().regex(
      /^[a-f\d]{24}$/i,
      "Invalid course ID"
    ),
  }),
});