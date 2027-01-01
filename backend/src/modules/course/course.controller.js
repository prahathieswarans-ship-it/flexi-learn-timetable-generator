
import * as courseService from "./course.service.js";
import asyncHandler from "../../utils/asyncHandler.js";

// Create Course
export const createCourse = asyncHandler(async (req, res) => {
  const course = await courseService.createCourse(req.body);

  res.status(201).json({
    success: true,
    message: "Course created successfully",
    data: course,
  });
});

// Get All Courses
export const getCourses = asyncHandler(async (req, res) => {
  const courses = await courseService.getCourses();

  res.status(200).json({
    success: true,
    count: courses.length,
    data: courses,
  });
});

// Get Course By ID
export const getCourseById = asyncHandler(async (req, res) => {
  const course = await courseService.getCourseById(req.params.id);

  res.status(200).json({
    success: true,
    data: course,
  });
});

// Update Course
export const updateCourse = asyncHandler(async (req, res) => {
  const course = await courseService.updateCourse(
    req.params.id,
    req.body
  );

  res.status(200).json({
    success: true,
    message: "Course updated successfully",
    data: course,
  });
});

// Delete Course
export const deleteCourse = asyncHandler(async (req, res) => {
  await courseService.deleteCourse(req.params.id);

  res.status(200).json({
    success: true,
    message: "Course deleted successfully",
  });
});
