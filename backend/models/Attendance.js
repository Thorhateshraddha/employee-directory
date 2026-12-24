import mongoose from "mongoose";
const attendanceSchema = new mongoose.Schema(
  {
    employee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      required: true,
    },
    date: { type: Date, required: true },
    status: {
      type: String,
      enum: ["Present", "Absent", "Leave", "Work From Home"],
      default: "Present",
    },
    note: { type: String, trim: true, maxlength: 250, default: "" },
  },
  { timestamps: true },
);
attendanceSchema.index({ employee: 1, date: 1 }, { unique: true });
export default mongoose.model("Attendance", attendanceSchema);
