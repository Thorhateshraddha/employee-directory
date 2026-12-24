
import mongoose from "mongoose";

const checklistSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    completed: { type: Boolean, default: false },
  },
  { _id: true }
);

const documentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    status: {
      type: String,
      enum: ["Pending", "Submitted", "Verified", "Rejected"],
      default: "Pending",
    },
  },
  { _id: true }
);

const onboardingSchema = new mongoose.Schema(
  {
    employee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      required: true,
      unique: true,
    },

    status: {
      type: String,
      enum: ["Not Started", "In Progress", "Completed"],
      default: "Not Started",
    },

    checklist: {
      type: [checklistSchema],
      default: [
        { title: "Personal information completed" },
        { title: "Employment details verified" },
        { title: "Identity documents submitted" },
        { title: "Company policies acknowledged" },
        { title: "System account created" },
        { title: "Orientation completed" },
      ],
    },

    emergencyContact: {
      name: { type: String, trim: true, default: "" },
      relationship: { type: String, trim: true, default: "" },
      phone: { type: String, trim: true, default: "" },
    },

    documents: {
      type: [documentSchema],
      default: [
        { name: "Resume" },
        { name: "Identity Proof" },
        { name: "Educational Certificates" },
        { name: "Address Proof" },
      ],
    },

    progress: { type: Number, default: 0 },
  },
  { timestamps: true }
);

onboardingSchema.index({ employee: 1 }, { unique: true });

export default mongoose.model("Onboarding", onboardingSchema);
