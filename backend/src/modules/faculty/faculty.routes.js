
import express from "express";

import * as facultyController from "./faculty.controller.js";
import validate from "../../middlewares/validate.js";

import {
  createFacultySchema,
  updateFacultySchema,
  facultyIdSchema,
} from "./faculty.validation.js";

const router = express.Router();

// Create faculty
router.post(
  "/",
  validate(createFacultySchema),
  facultyController.createFaculty
);

// Get all faculty
router.get(
  "/",
  facultyController.getFaculties
);

// Get faculty by MongoDB ID
router.get(
  "/:id",
  validate(facultyIdSchema),
  facultyController.getFacultyById
);

// Update faculty
router.patch(
  "/:id",
  validate(facultyIdSchema),
  validate(updateFacultySchema),
  facultyController.updateFaculty
);

// Delete faculty
router.delete(
  "/:id",
  validate(facultyIdSchema),
  facultyController.deleteFaculty
);

export default router;
