import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    course_code: {
      type: String,
      required: [true, "Course code is required"],
      unique: true,
      trim: true,
      uppercase: true,
      maxlength: [20, "Course code cannot exceed 20 characters"],
    },

    course_name: {
      type: String,
      required: [true, "Course name is required"],
      trim: true,
      maxlength: [150, "Course name cannot exceed 150 characters"],
    },
  },
  {
    timestamps: true,
  }
);

const Course = mongoose.model("Course", courseSchema);

export default Course;