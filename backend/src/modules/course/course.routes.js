
import express from "express";

import * as courseController from "./course.controller.js";
import validate from "../../middlewares/validate.js";

import {
  createCourseSchema,
  updateCourseSchema,
  courseIdSchema,
} from "./course.validation.js";

const router = express.Router();

// Create course
router.post(
  "/",
  validate(createCourseSchema),
  courseController.createCourse
);

// Get all courses
router.get(
  "/",
  courseController.getCourses
);

// Get course by ID
router.get(
  "/:id",
  validate(courseIdSchema),
  courseController.getCourseById
);

// Update course
router.patch(
  "/:id",
  validate(courseIdSchema),
  validate(updateCourseSchema),
  courseController.updateCourse
);

// Delete course
router.delete(
  "/:id",
  validate(courseIdSchema),
  courseController.deleteCourse
);

export default router;
