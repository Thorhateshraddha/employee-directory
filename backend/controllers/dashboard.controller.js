
import Employee from "../models/Employee.js";
import Department from "../models/Department.js";
import Attendance from "../models/Attendance.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getDashboardAnalytics = asyncHandler(async (req, res) => {
  // Get today's date from the frontend
  const dateString = req.query.date;

  const today = dateString
    ? new Date(`${dateString}T00:00:00.000Z`)
    : new Date();

  if (Number.isNaN(today.getTime())) {
    return res.status(400).json({
      success: false,
      message: "Invalid dashboard date",
    });
  }

  const startOfDay = new Date(today);
  startOfDay.setUTCHours(0, 0, 0, 0);

  const endOfDay = new Date(startOfDay);
  endOfDay.setUTCDate(endOfDay.getUTCDate() + 1);

  // Last six months
  const now = new Date();

  const sixMonthsAgo = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 5, 1)
  );

  // Fetch all dashboard information
  const [
    totalEmployees,
    activeEmployees,
    inactiveEmployees,
    totalDepartments,
    departments,
    departmentCounts,
    attendanceCounts,
    monthlyJoining,
    recentEmployees,
  ] = await Promise.all([
    Employee.countDocuments(),

    Employee.countDocuments({ isActive: true }),

    Employee.countDocuments({ isActive: false }),

    Department.countDocuments(),

    Department.find().select("name").lean(),

    Employee.aggregate([
      {
        $group: {
          _id: "$department",
          count: { $sum: 1 },
        },
      },
    ]),

    Attendance.aggregate([
      {
        $match: {
          date: {
            $gte: startOfDay,
            $lt: endOfDay,
          },
        },
      },
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]),

    Employee.aggregate([
      {
        $match: {
          joiningDate: { $gte: sixMonthsAgo },
        },
      },
      {
        $group: {
          _id: {
            $dateToString: {
              format: "%Y-%m",
              date: "$joiningDate",
              timezone: "Asia/Kolkata",
            },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]),

    Employee.find()
      .populate("department", "name")
      .sort({ createdAt: -1 })
      .limit(5)
      .lean(),
  ]);

  // Department-wise employee counts
  const departmentStats = departments.map((department) => {
    const found = departmentCounts.find(
      (item) => String(item._id) === String(department._id)
    );

    return {
      name: department.name,
      count: found ? found.count : 0,
    };
  });

  // Attendance summary
  const attendance = {
    present: 0,
    absent: 0,
    leave: 0,
    workFromHome: 0,
    totalMarked: 0,
    percentage: 0,
  };

  attendanceCounts.forEach((item) => {
    if (item._id === "Present") attendance.present = item.count;
    if (item._id === "Absent") attendance.absent = item.count;
    if (item._id === "Leave") attendance.leave = item.count;

    if (item._id === "Work From Home") {
      attendance.workFromHome = item.count;
    }
  });

  attendance.totalMarked =
    attendance.present +
    attendance.absent +
    attendance.leave +
    attendance.workFromHome;

  if (attendance.totalMarked > 0) {
    attendance.percentage = Math.round(
      ((attendance.present + attendance.workFromHome) /
        attendance.totalMarked) *
        100
    );
  }

  // Prepare all six months, including months with zero new employees
  const monthlyJoiningMap = {};

  monthlyJoining.forEach((item) => {
    monthlyJoiningMap[item._id] = item.count;
  });

  const monthlyJoiningStats = [];

  for (let i = 0; i < 6; i++) {
    const monthDate = new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 5 + i, 1)
    );

    const year = monthDate.getUTCFullYear();
    const month = String(monthDate.getUTCMonth() + 1).padStart(2, "0");
    const key = `${year}-${month}`;

    monthlyJoiningStats.push({
      month: monthDate.toLocaleString("en-US", {
        month: "short",
        timeZone: "UTC",
      }),
      count: monthlyJoiningMap[key] || 0,
    });
  }

  res.json({
    success: true,
    data: {
      stats: {
        total: totalEmployees,
        active: activeEmployees,
        inactive: inactiveEmployees,
        departments: totalDepartments,
      },
      attendance,
      departmentStats,
      monthlyJoiningStats,
      recentEmployees,
    },
  });
});
