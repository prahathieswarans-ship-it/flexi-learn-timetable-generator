
import * as facultyRepository from "./faculty.repository.js";

// Create Faculty
export const createFaculty = async (facultyData) => {
  const facultyId = facultyData.faculty_id.trim().toUpperCase();
  const userId = facultyData.faculty_user_id.trim();

  // Check duplicate faculty ID
  const existingFaculty = await facultyRepository.findByFacultyId(
    facultyId
  );

  if (existingFaculty) {
    const error = new Error("Faculty ID already exists");
    error.statusCode = 409;
    throw error;
  }

  // Check duplicate external user ID
  const existingUser = await facultyRepository.findByUserId(userId);

  if (existingUser) {
    const error = new Error("Faculty user ID already exists");
    error.statusCode = 409;
    throw error;
  }

  return facultyRepository.create({
    faculty_id: facultyId,
    faculty_user_id: userId,
    faculty_name: facultyData.faculty_name.trim(),
  });
};

// Get All Faculty
export const getFaculties = async () => {
  return facultyRepository.findAll();
};

// Get Faculty By MongoDB ID
export const getFacultyById = async (id) => {
  const faculty = await facultyRepository.findById(id);

  if (!faculty) {
    const error = new Error("Faculty not found");
    error.statusCode = 404;
    throw error;
  }

  return faculty;
};

// Update Faculty
export const updateFaculty = async (id, facultyData) => {
  const existingFaculty = await facultyRepository.findById(id);

  if (!existingFaculty) {
    const error = new Error("Faculty not found");
    error.statusCode = 404;
    throw error;
  }

  const updateData = {};

  // Update faculty ID
  if (facultyData.faculty_id !== undefined) {
    const facultyId = facultyData.faculty_id.trim().toUpperCase();

    const duplicate = await facultyRepository.findByFacultyId(facultyId);

    if (
      duplicate &&
      duplicate._id.toString() !== id
    ) {
      const error = new Error("Faculty ID already exists");
      error.statusCode = 409;
      throw error;
    }

    updateData.faculty_id = facultyId;
  }

  // Update external user ID
  if (facultyData.faculty_user_id !== undefined) {
    const userId = facultyData.faculty_user_id.trim();

    const duplicate = await facultyRepository.findByUserId(userId);

    if (
      duplicate &&
      duplicate._id.toString() !== id
    ) {
      const error = new Error("Faculty user ID already exists");
      error.statusCode = 409;
      throw error;
    }

    updateData.faculty_user_id = userId;
  }

  // Update faculty name
  if (facultyData.faculty_name !== undefined) {
    updateData.faculty_name = facultyData.faculty_name.trim();
  }

  const updatedFaculty = await facultyRepository.updateById(
    id,
    updateData
  );

  if (!updatedFaculty) {
    const error = new Error("Faculty not found");
    error.statusCode = 404;
    throw error;
  }

  return updatedFaculty;
};

// Delete Faculty
export const deleteFaculty = async (id) => {
  const faculty = await facultyRepository.deleteById(id);

  if (!faculty) {
    const error = new Error("Faculty not found");
    error.statusCode = 404;
    throw error;
  }

  return faculty;
};
