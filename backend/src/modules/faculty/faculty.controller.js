
import * as facultyService from "./faculty.service.js";
import asyncHandler from "../../utils/asyncHandler.js";

// Create Faculty
export const createFaculty = asyncHandler(async (req, res) => {
  const faculty = await facultyService.createFaculty(req.body);

  res.status(201).json({
    success: true,
    message: "Faculty created successfully",
    data: faculty,
  });
});

// Get All Faculty
export const getFaculties = asyncHandler(async (req, res) => {
  const faculties = await facultyService.getFaculties();

  res.status(200).json({
    success: true,
    count: faculties.length,
    data: faculties,
  });
});

// Get Faculty By ID
export const getFacultyById = asyncHandler(async (req, res) => {
  const faculty = await facultyService.getFacultyById(req.params.id);

  res.status(200).json({
    success: true,
    data: faculty,
  });
});

// Update Faculty
export const updateFaculty = asyncHandler(async (req, res) => {
  const faculty = await facultyService.updateFaculty(
    req.params.id,
    req.body
  );

  res.status(200).json({
    success: true,
    message: "Faculty updated successfully",
    data: faculty,
  });
});

// Delete Faculty
export const deleteFaculty = asyncHandler(async (req, res) => {
  await facultyService.deleteFaculty(req.params.id);

  res.status(200).json({
    success: true,
    message: "Faculty deleted successfully",
  });
});
