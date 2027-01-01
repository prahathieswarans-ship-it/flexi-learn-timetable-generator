
import * as courseRepository from "./course.repository.js";

// Create Course
export const createCourse = async (courseData) => {
  const normalizedCode = courseData.course_code.trim().toUpperCase();

  // Check whether course code already exists
  const existingCourse = await courseRepository.findByCode(
    normalizedCode
  );

  if (existingCourse) {
    const error = new Error("Course code already exists");
    error.statusCode = 409;
    throw error;
  }

  return courseRepository.create({
    course_code: normalizedCode,
    course_name: courseData.course_name.trim(),
  });
};

// Get All Courses
export const getCourses = async () => {
  return courseRepository.findAll();
};

// Get Course By ID
export const getCourseById = async (id) => {
  const course = await courseRepository.findById(id);

  if (!course) {
    const error = new Error("Course not found");
    error.statusCode = 404;
    throw error;
  }

  return course;
};

// Update Course
export const updateCourse = async (id, courseData) => {
  // First, check whether the course exists
  const existingCourse = await courseRepository.findById(id);

  if (!existingCourse) {
    const error = new Error("Course not found");
    error.statusCode = 404;
    throw error;
  }

  // Prepare only the fields supplied by the client
  const updateData = {};

  if (courseData.course_code !== undefined) {
    const normalizedCode = courseData.course_code.trim().toUpperCase();

    // Check whether another course uses this code
    const duplicate = await courseRepository.findByCode(
      normalizedCode
    );

    if (
      duplicate &&
      duplicate._id.toString() !== id
    ) {
      const error = new Error("Course code already exists");
      error.statusCode = 409;
      throw error;
    }

    updateData.course_code = normalizedCode;
  }

  if (courseData.course_name !== undefined) {
    updateData.course_name = courseData.course_name.trim();
  }

  const updatedCourse = await courseRepository.updateById(
    id,
    updateData
  );

  if (!updatedCourse) {
    const error = new Error("Course not found");
    error.statusCode = 404;
    throw error;
  }

  return updatedCourse;
};

// Delete Course
export const deleteCourse = async (id) => {
  const course = await courseRepository.deleteById(id);

  if (!course) {
    const error = new Error("Course not found");
    error.statusCode = 404;
    throw error;
  }

  return course;
};
