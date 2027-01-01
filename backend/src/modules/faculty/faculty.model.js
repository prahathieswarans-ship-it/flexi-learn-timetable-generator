import mongoose from "mongoose";

const facultySchema = new mongoose.Schema(
  {
    faculty_id: {
      type: String,
      required: [true, "Faculty ID is required"],
      unique: true,
      trim: true,
      uppercase: true,
      maxlength: [20, "Faculty ID cannot exceed 20 characters"],
    },

    faculty_user_id: {
      type: String,
      required: [true, "Faculty user ID is required"],
      unique: true,
      trim: true,
      maxlength: [10, "Faculty user ID cannot exceed 10 characters"],
    },

    faculty_name: {
      type: String,
      required: [true, "Faculty name is required"],
      trim: true,
      maxlength: [30, "Faculty name cannot exceed 30 characters"],
    },
  },
  {
    timestamps: true,
  },
);

const Faculty = mongoose.model("Faculty", facultySchema);

export default Faculty;
