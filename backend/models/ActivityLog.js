import mongoose from "mongoose";
const activityLogSchema = new mongoose.Schema(
  {
    action: { type: String, required: true, trim: true },
    entityType: {
      type: String,
      enum: ["Employee", "Department", "Attendance", "Settings"],
      required: true,
    },
    entityName: { type: String, default: "" },
    details: { type: String, default: "" },
  },
  { timestamps: true },
);
activityLogSchema.index({ createdAt: -1 });
export default mongoose.model("ActivityLog", activityLogSchema);
