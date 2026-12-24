
import mongoose from "mongoose";
import Employee from "../models/Employee.js";
import Onboarding from "../models/Onboarding.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { logActivity } from "../utils/logActivity.js";

const calculateProgress = (checklist) => {
  if (!checklist || checklist.length === 0) return 0;

  const completed = checklist.filter((item) => item.completed).length;

  return Math.round((completed / checklist.length) * 100);
};

const getStatus = (progress) => {
  if (progress === 100) return "Completed";
  if (progress > 0) return "In Progress";
  return "Not Started";
};

// Get all employees with their onboarding information
export const listOnboarding = asyncHandler(async (req, res) => {
  const employees = await Employee.find()
    .populate("department", "name")
    .sort({ createdAt: -1 });

  const records = await Onboarding.find();

  const data = employees.map((employee) => {
    const onboarding = records.find(
      (record) => record.employee.toString() === employee._id.toString()
    );

    return {
      employee,
      onboarding: onboarding || null,
      status: onboarding?.status || "Not Started",
      progress: onboarding?.progress || 0,
    };
  });

  res.json({ success: true, data });
});

// Get or initialize onboarding for one employee
export const getEmployeeOnboarding = asyncHandler(async (req, res) => {
  const { employeeId } = req.params;

  if (!mongoose.isValidObjectId(employeeId)) {
    return res.status(400).json({
      success: false,
      message: "Invalid employee ID",
    });
  }

  const employee = await Employee.findById(employeeId)
    .populate("department", "name");

  if (!employee) {
    return res.status(404).json({
      success: false,
      message: "Employee not found",
    });
  }

  let onboarding = await Onboarding.findOne({ employee: employeeId });

  if (!onboarding) {
    onboarding = await Onboarding.create({ employee: employeeId });
  }

  res.json({
    success: true,
    data: { employee, onboarding },
  });
});

// Update onboarding information
export const updateEmployeeOnboarding = asyncHandler(async (req, res) => {
  const { employeeId } = req.params;
  const { checklist, emergencyContact, documents } = req.body;

  if (!mongoose.isValidObjectId(employeeId)) {
    return res.status(400).json({
      success: false,
      message: "Invalid employee ID",
    });
  }

  const employee = await Employee.findById(employeeId);

  if (!employee) {
    return res.status(404).json({
      success: false,
      message: "Employee not found",
    });
  }

  let onboarding = await Onboarding.findOne({ employee: employeeId });

  if (!onboarding) {
    onboarding = await Onboarding.create({ employee: employeeId });
  }

  if (checklist !== undefined) {
    if (!Array.isArray(checklist)) {
      return res.status(400).json({
        success: false,
        message: "Checklist must be an array",
      });
    }

    const validIds = onboarding.checklist.map((item) => item._id.toString());

    for (const item of checklist) {
      if (
        !item._id ||
        !validIds.includes(String(item._id)) ||
        typeof item.completed !== "boolean"
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid checklist update",
        });
      }
    }

    checklist.forEach((updatedItem) => {
      const existing = onboarding.checklist.id(updatedItem._id);
      if (existing) existing.completed = updatedItem.completed;
    });
  }

  if (emergencyContact !== undefined) {
    onboarding.emergencyContact = {
      name: String(emergencyContact.name || "").trim(),
      relationship: String(emergencyContact.relationship || "").trim(),
      phone: String(emergencyContact.phone || "").trim(),
    };
  }

  if (documents !== undefined) {
    if (!Array.isArray(documents)) {
      return res.status(400).json({
        success: false,
        message: "Documents must be an array",
      });
    }

    const allowedStatuses = ["Pending", "Submitted", "Verified", "Rejected"];
    const validIds = onboarding.documents.map((doc) => doc._id.toString());

    for (const doc of documents) {
      if (
        !doc._id ||
        !validIds.includes(String(doc._id)) ||
        !allowedStatuses.includes(doc.status)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid document update",
        });
      }
    }

    documents.forEach((updatedDoc) => {
      const existing = onboarding.documents.id(updatedDoc._id);
      if (existing) existing.status = updatedDoc.status;
    });
  }

  onboarding.progress = calculateProgress(onboarding.checklist);
  onboarding.status = getStatus(onboarding.progress);

  await onboarding.save();

  await logActivity(
    "Updated employee onboarding",
    "Onboarding",
    employee.name,
    `Onboarding progress: ${onboarding.progress}%`
  );

  res.json({
    success: true,
    message: "Onboarding updated successfully",
    data: onboarding,
  });
});
