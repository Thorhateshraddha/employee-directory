import Employee from "../models/Employee.js";
import Department from "../models/Department.js";
import Attendance from "../models/Attendance.js";
export const getReports = async (_req, res, next) => {
  try {
    const [
      totalEmployees,
      activeEmployees,
      departmentRows,
      monthlyRows,
      attendanceRows,
      totalDepartments,
    ] = await Promise.all([
      Employee.countDocuments(),
      Employee.countDocuments({ isActive: true }),
      Employee.aggregate([
        { $group: { _id: "$department", count: { $sum: 1 } } },
        {
          $lookup: {
            from: "departments",
            localField: "_id",
            foreignField: "_id",
            as: "department",
          },
        },
        { $unwind: { path: "$department", preserveNullAndEmptyArrays: true } },
        {
          $project: {
            _id: 0,
            name: { $ifNull: ["$department.name", "Unassigned"] },
            count: 1,
          },
        },
        { $sort: { count: -1 } },
      ]),
      Employee.aggregate([
        {
          $group: {
            _id: { $dateToString: { format: "%Y-%m", date: "$joiningDate" } },
            count: { $sum: 1 },
          },
        },
        { $sort: { _id: 1 } },
        { $limit: 12 },
      ]),
      Attendance.aggregate([
        { $group: { _id: "$status", count: { $sum: 1 } } },
      ]),
      Department.countDocuments(),
    ]);
    const inactiveEmployees = totalEmployees - activeEmployees;
    res.json({
      success: true,
      data: {
        summary: {
          totalEmployees,
          activeEmployees,
          inactiveEmployees,
          totalDepartments,
        },
        departments: departmentRows,
        monthlyJoining: monthlyRows.map((x) => ({
          month: x._id,
          count: x.count,
        })),
        attendance: attendanceRows.map((x) => ({
          status: x._id,
          count: x.count,
        })),
      },
    });
  } catch (error) {
    next(error);
  }
};
