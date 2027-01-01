import Course from "./course.model.js";

// Create a new course
export const create = (courseData) => {
  return Course.create(courseData);
};

// Find course by course code
export const findByCode = (courseCode) => {
  return Course.findOne({
    course_code: courseCode,
  });
};

// Get all courses
export const findAll = () => {
  return Course.find().sort({ createdAt: -1 });
};

// Find course by ID
export const findById = (id) => {
  return Course.findById(id);
};

// Update course by ID
export const updateById = (id, courseData) => {
  return Course.findByIdAndUpdate(
    id,
    courseData,
    {
      new: true,
      runValidators: true,
    }
  );
};

// Delete course by ID
export const deleteById = (id) => {
  return Course.findByIdAndDelete(id);
};