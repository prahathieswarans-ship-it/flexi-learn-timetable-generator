import Faculty from "./faculty.model.js";

// Create faculty
export const create = async (facultyData) => {
  return Faculty.create(facultyData);
};

// Find faculty by faculty ID
export const findByFacultyId = async (facultyId) => {
  return Faculty.findOne({
    faculty_id: facultyId,
  });
};

// Find faculty by external user ID
export const findByUserId = async (userId) => {
  return Faculty.findOne({
    faculty_user_id: userId,
  });
};

// Get all faculty members
export const findAll = async () => {
  return Faculty.find().sort({ createdAt: -1 });
};

// Find faculty by MongoDB ID
export const findById = async (id) => {
  return Faculty.findById(id);
};

// Update faculty
export const updateById = async (id, facultyData) => {
  return Faculty.findByIdAndUpdate(id, facultyData, {
    new: true,
    runValidators: true,
  });
};

// Delete faculty
export const deleteById = async (id) => {
  return Faculty.findByIdAndDelete(id);
};
