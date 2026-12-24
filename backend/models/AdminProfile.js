
import mongoose from "mongoose";

const adminProfileSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      default: "",
    },
    designation: {
      type: String,
      default: "Administrator",
    },
    department: {
      type: String,
      default: "Administration",
    },
    avatarUrl: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

export default mongoose.model("AdminProfile", adminProfileSchema);
