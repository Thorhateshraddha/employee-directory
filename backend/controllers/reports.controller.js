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
export const getReportExport = async (req, res, next) => {
  try {
    const { type, startDate, endDate } = req.query;

    let rows = [];

    // Build date filter
    const dateFilter = {};

    if (startDate || endDate) {
      dateFilter.$gte = startDate
        ? new Date(startDate)
        : new Date("2000-01-01");

      if (endDate) {
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        dateFilter.$lte = end;
      }
    }

    if (type === "employees") {
      const filter = {};

      if (startDate || endDate) {
        filter.joiningDate = dateFilter;
      }

      const employees = await Employee.find(filter)
        .populate("department", "name")
        .sort({ name: 1 })
        .lean();

      rows = employees.map((employee) => ({
        Name: employee.name,
        Email: employee.email,
        "Job Title": employee.jobTitle,
        Department: employee.department?.name || "Unassigned",
        "Joining Date": employee.joiningDate
          ? new Date(employee.joiningDate).toLocaleDateString("en-IN")
          : "",
        Status: employee.isActive ? "Active" : "Inactive",
      }));
    } else if (type === "attendance") {
      const filter = {};

      if (startDate || endDate) {
        filter.date = dateFilter;
      }

      const attendance = await Attendance.find(filter)
        .populate({
          path: "employee",
          select: "name email jobTitle department",
          populate: {
            path: "department",
            select: "name",
          },
        })
        .sort({ date: -1 })
        .lean();

      rows = attendance.map((record) => ({
        Employee: record.employee?.name || "Unknown",
        Email: record.employee?.email || "",
        Department: record.employee?.department?.name || "Unassigned",
        Date: record.date
          ? new Date(record.date).toLocaleDateString("en-IN")
          : "",
        Status: record.status,
        Note: record.note || "",
      }));
    } else if (type === "departments") {
      const departmentRows = await Employee.aggregate([
        {
          $group: {
            _id: "$department",
            count: { $sum: 1 },
            active: {
              $sum: { $cond: ["$isActive", 1, 0] },
            },
          },
        },
        {
          $lookup: {
            from: "departments",
            localField: "_id",
            foreignField: "_id",
            as: "department",
          },
        },
        {
          $unwind: {
            path: "$department",
            preserveNullAndEmptyArrays: true,
          },
        },
      ]);

      rows = departmentRows.map((item) => ({
        Department: item.department?.name || "Unassigned",
        "Total Employees": item.count,
        "Active Employees": item.active,
        "Inactive Employees": item.count - item.active,
      }));
    } else {
      return res.status(400).json({
        success: false,
        message: "Invalid report type.",
      });
    }

    res.status(200).json({
      success: true,
      data: rows,
    });
  } catch (error) {
    next(error);
  }
};