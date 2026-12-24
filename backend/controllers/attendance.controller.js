import mongoose from "mongoose";
import Attendance from "../models/Attendance.js";
import Employee from "../models/Employee.js";
import { logActivity } from "../utils/logActivity.js";
const validStatuses = ["Present", "Absent", "Leave", "Work From Home"];
export const listAttendance = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.date) {
      const d = new Date(`${req.query.date}T00:00:00.000Z`);
      if (Number.isNaN(d.getTime()))
        return res
          .status(400)
          .json({ success: false, message: "Invalid date" });
      filter.date = { $gte: d, $lt: new Date(d.getTime() + 86400000) };
    }
    if (req.query.employee && mongoose.isValidObjectId(req.query.employee))
      filter.employee = req.query.employee;
    const rows = await Attendance.find(filter)
      .populate("employee", "name email jobTitle")
      .sort({ date: -1, updatedAt: -1 })
      .limit(200);
    res.json({ success: true, data: rows });
  } catch (error) {
    next(error);
  }
};
export const saveAttendance = async (req, res, next) => {
  try {
    const { employee, date, status, note = "" } = req.body;
    if (!mongoose.isValidObjectId(employee))
      return res
        .status(400)
        .json({ success: false, message: "Select a valid employee" });
    if (!date || Number.isNaN(new Date(date).getTime()))
      return res
        .status(400)
        .json({ success: false, message: "Select a valid date" });
    if (!validStatuses.includes(status))
      return res
        .status(400)
        .json({ success: false, message: "Select a valid attendance status" });
    const person = await Employee.findById(employee);
    if (!person)
      return res
        .status(404)
        .json({ success: false, message: "Employee not found" });
    const day = new Date(`${date}T00:00:00.000Z`);
    const row = await Attendance.findOneAndUpdate(
      { employee, date: day },
      { employee, date: day, status, note },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      },
    ).populate("employee", "name email jobTitle");
    await logActivity(
      "Marked attendance",
      "Attendance",
      person.name,
      `${date}: ${status}`,
    );
    res.json({
      success: true,
      message: "Attendance saved successfully",
      data: row,
    });
  } catch (error) {
    next(error);
  }
};
