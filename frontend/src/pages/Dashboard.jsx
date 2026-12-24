
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  Users,
  UserCheck,
  UserX,
  Building2,
  Plus,
  RefreshCw,
  CalendarDays,
  TrendingUp,
  BriefcaseBusiness,
  Clock3,
  ArrowUpRight,
  UserPlus,
  Activity,
  Download,
} from "lucide-react";

import { managementService } from "../services/managementService";
import { getErrorMessage } from "../api/client";
import { formatDate } from "../utils/formatDate";

// Get today's date in local YYYY-MM-DD format
function getToday() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

// Reusable dashboard statistic card
function AnalyticsCard({ title, value, description, icon: Icon, color }) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-emerald-50 text-emerald-600",
    orange: "bg-orange-50 text-orange-600",
    violet: "bg-violet-50 text-violet-600",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-3 text-3xl font-extrabold text-slate-900">
            {value}
          </h3>
        </div>

        <div className={`rounded-xl p-3 ${colors[color]}`}>
          <Icon size={22} />
        </div>
      </div>

      <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4">
        <TrendingUp size={14} className="text-emerald-600" />
        <span className="text-xs text-slate-500">{description}</span>
      </div>
    </div>
  );
}

// Reusable section heading
function SectionHeading({ title, description, action }) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h3 className="text-base font-bold text-slate-900">{title}</h3>
        <p className="mt-1 text-xs text-slate-500">{description}</p>
      </div>
      {action}
    </div>
  );
}

export default function Dashboard() {
  const [date, setDate] = useState(getToday());
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  async function loadDashboard(selectedDate = date) {
    try {
      setError("");

      if (dashboard) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      const result = await managementService.dashboard({
        date: selectedDate,
      });

      setDashboard(result);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    loadDashboard(date);
  }, [date]);

  if (loading) {
    return (
      <div className="flex min-h-[350px] items-center justify-center">
        <div className="text-center">
          <RefreshCw
            size={30}
            className="mx-auto animate-spin text-blue-600"
          />
          <p className="mt-3 text-sm font-medium text-slate-500">
            Loading dashboard analytics...
          </p>
        </div>
      </div>
    );
  }

  if (!dashboard) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
        <p className="font-semibold text-red-700">
          Unable to load dashboard analytics.
        </p>
        <p className="mt-2 text-sm text-red-600">{error}</p>
        <button
          onClick={() => loadDashboard()}
          className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
        >
          Try again
        </button>
      </div>
    );
  }

  const {
    stats,
    attendance,
    departmentStats,
    monthlyJoiningStats,
    recentEmployees,
  } = dashboard;

  const maxDepartment = Math.max(
    1,
    ...departmentStats.map((item) => item.count)
  );

  const maxJoining = Math.max(
    1,
    ...monthlyJoiningStats.map((item) => item.count)
  );

  const attendanceColors = [
    { name: "Present", value: attendance.present, color: "#10b981" },
    { name: "Absent", value: attendance.absent, color: "#ef4444" },
    { name: "Leave", value: attendance.leave, color: "#f59e0b" },
    {
      name: "Work From Home",
      value: attendance.workFromHome,
      color: "#6366f1",
    },
  ];

  const attendanceTotal = attendance.totalMarked;

  let currentAngle = 0;

  const attendanceGradient =
    attendanceTotal === 0
      ? "#e2e8f0"
      : `conic-gradient(${attendanceColors
          .map((item) => {
            const start = currentAngle;
            const percentage = (item.value / attendanceTotal) * 100;
            currentAngle += percentage;
            return `${item.color} ${start}% ${currentAngle}%`;
          })
          .join(", ")})`;

  const activePercentage =
    stats.total > 0
      ? Math.round((stats.active / stats.total) * 100)
      : 0;

  return (
    <div className="space-y-7">

      {/* DASHBOARD HEADER */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 px-6 py-7 text-white shadow-lg sm:px-8">
        <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full border-[28px] border-white/10" />
        <div className="absolute -bottom-20 right-40 h-48 w-48 rounded-full bg-white/5" />

        <div className="relative flex flex-wrap items-center justify-between gap-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-100">
              PeopleDesk Analytics
            </p>

            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              Dashboard Overview
            </h2>

            <p className="mt-2 text-sm text-blue-100">
              Monitor your workforce, attendance and employee growth.
            </p>
          </div>

          <Link
            to="/employees/new"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-blue-700 shadow-sm transition hover:bg-blue-50"
          >
            <Plus size={17} />
            Add employee
          </Link>
        </div>
      </section>

      {/* ERROR MESSAGE */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* FILTER AND REFRESH */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-slate-900">
            Workforce analytics
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Live insights from your employee database
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2">
            <CalendarDays size={16} className="text-slate-500" />
            <input
              type="date"
              value={date}
              max={getToday()}
              onChange={(e) => setDate(e.target.value)}
              className="w-[130px] bg-transparent text-xs font-semibold text-slate-700 outline-none"
            />
          </div>

          <button
            onClick={() => loadDashboard()}
            disabled={refreshing}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw
              size={15}
              className={refreshing ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>
      </div>

      {/* WORKFORCE STATISTICS */}
      <section>
        <SectionHeading
          title="Workforce snapshot"
          description="Overview of your employee records"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <AnalyticsCard
            title="Total employees"
            value={stats.total}
            description="All employee records"
            icon={Users}
            color="blue"
          />

          <AnalyticsCard
            title="Active employees"
            value={stats.active}
            description={`${activePercentage}% of total workforce`}
            icon={UserCheck}
            color="green"
          />

          <AnalyticsCard
            title="Inactive employees"
            value={stats.inactive}
            description="Currently inactive employees"
            icon={UserX}
            color="orange"
          />

          <AnalyticsCard
            title="Departments"
            value={stats.departments}
            description="Available departments"
            icon={Building2}
            color="violet"
          />
        </div>
      </section>

      {/* ATTENDANCE ANALYTICS */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <SectionHeading
          title="Attendance analytics"
          description={`Attendance breakdown for ${date}`}
        />

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">

          {/* DONUT CHART */}
          <div className="flex flex-col items-center justify-center gap-5 sm:flex-row">
            <div
              className="relative flex h-48 w-48 shrink-0 items-center justify-center rounded-full"
              style={{ background: attendanceGradient }}
            >
              <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-white shadow-inner">
                <span className="text-3xl font-extrabold text-slate-900">
                  {attendance.percentage}%
                </span>
                <span className="mt-1 text-[11px] font-medium text-slate-500">
                  Attendance rate
                </span>
              </div>
            </div>

            <div className="w-full space-y-3">
              {attendanceColors.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm text-slate-600">
                      {item.name}
                    </span>
                  </div>
                  <span className="text-sm font-bold text-slate-900">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ATTENDANCE SUMMARY */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-emerald-50 p-4">
              <UserCheck className="text-emerald-600" size={21} />
              <h4 className="mt-3 text-2xl font-extrabold text-emerald-700">
                {attendance.present}
              </h4>
              <p className="mt-1 text-xs text-emerald-700">Present</p>
            </div>

            <div className="rounded-xl bg-red-50 p-4">
              <UserX className="text-red-600" size={21} />
              <h4 className="mt-3 text-2xl font-extrabold text-red-700">
                {attendance.absent}
              </h4>
              <p className="mt-1 text-xs text-red-700">Absent</p>
            </div>

            <div className="rounded-xl bg-amber-50 p-4">
              <Clock3 className="text-amber-600" size={21} />
              <h4 className="mt-3 text-2xl font-extrabold text-amber-700">
                {attendance.leave}
              </h4>
              <p className="mt-1 text-xs text-amber-700">On leave</p>
            </div>

            <div className="rounded-xl bg-indigo-50 p-4">
              <Activity className="text-indigo-600" size={21} />
              <h4 className="mt-3 text-2xl font-extrabold text-indigo-700">
                {attendance.workFromHome}
              </h4>
              <p className="mt-1 text-xs text-indigo-700">Work from home</p>
            </div>
          </div>
        </div>

        <div className="mt-5 rounded-xl bg-slate-50 px-4 py-3 text-xs text-slate-500">
          {attendanceTotal === 0
            ? "No attendance records have been marked for this date."
            : `${attendanceTotal} attendance records marked for this date. Attendance rate is calculated from marked records only. Present and Work From Home count as attended.`}
        </div>
      </section>

      {/* MONTHLY JOINING AND DEPARTMENT ANALYTICS */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">

        {/* MONTHLY JOINING CHART */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <SectionHeading
            title="Employee growth"
            description="New employee joining trends over six months"
            action={
              <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">
                Last 6 months
              </span>
            }
          />

          <div className="flex h-56 items-end justify-around gap-3 border-b border-slate-100 pb-2">
            {monthlyJoiningStats.map((item, index) => (
              <div
                key={`${item.month}-${index}`}
                className="flex h-full flex-1 flex-col items-center justify-end gap-2"
              >
                <span className="text-xs font-bold text-slate-600">
                  {item.count}
                </span>

                <div className="flex h-36 w-full items-end justify-center">
                  <div
                    className={`w-full max-w-12 rounded-t-lg transition-all ${
                      item.count > 0
                        ? "bg-gradient-to-t from-blue-700 to-indigo-500"
                        : "bg-slate-100"
                    }`}
                    style={{
                      height: `${Math.max(
                        item.count > 0 ? 12 : 4,
                        (item.count / maxJoining) * 100
                      )}%`,
                    }}
                  />
                </div>

                <span className="text-xs font-semibold text-slate-500">
                  {item.month}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
            <UserPlus size={15} className="text-blue-600" />
            Employee joining date statistics
          </div>
        </section>

        {/* DEPARTMENT DISTRIBUTION */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <SectionHeading
            title="Department analytics"
            description="Employee distribution across departments"
          />

          <div className="space-y-5">
            {departmentStats.map((department, index) => (
              <div key={department.name}>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-slate-700">
                    {department.name}
                  </span>

                  <span className="text-xs font-bold text-slate-500">
                    {department.count} employees
                  </span>
                </div>

                <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full transition-all ${
                      index % 2 === 0
                        ? "bg-blue-600"
                        : "bg-indigo-500"
                    }`}
                    style={{
                      width: `${
                        stats.total > 0
                          ? (department.count / stats.total) * 100
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-xl bg-slate-50 p-3 text-xs text-slate-500">
            Department distribution is calculated using all employee records.
          </div>
        </section>
      </div>

      {/* RECENT EMPLOYEES */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Recently added employees
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Latest five employee records
            </p>
          </div>

          <Link
            to="/employees"
            className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:text-blue-900"
          >
            View directory <ArrowUpRight size={15} />
          </Link>
        </div>

        {recentEmployees.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {recentEmployees.map((employee) => (
              <Link
                key={employee._id}
                to={`/employees/${employee._id}`}
                className="flex flex-wrap items-center gap-3 px-5 py-4 transition hover:bg-slate-50 sm:flex-nowrap"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-extrabold text-blue-700">
                  {employee.name?.charAt(0)?.toUpperCase()}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold text-slate-800">
                    {employee.name}
                  </span>

                  <span className="mt-1 block truncate text-xs text-slate-500">
                    {employee.jobTitle} · {employee.department?.name || "No department"}
                  </span>
                </span>

                <span className="text-xs text-slate-400">
                  {formatDate(employee.createdAt || employee.joiningDate)}
                </span>

                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                    employee.isActive
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-orange-50 text-orange-700"
                  }`}
                >
                  {employee.isActive ? "Active" : "Inactive"}
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="px-5 py-12 text-center text-sm text-slate-500">
            No employees available.
          </div>
        )}
      </section>

      {/* QUICK ACTIONS */}
      <section>
        <SectionHeading
          title="Quick actions"
          description="Frequently used management operations"
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Link
            to="/employees/new"
            className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-blue-300 hover:shadow-sm"
          >
            <span className="rounded-lg bg-blue-50 p-3 text-blue-600">
              <UserPlus size={20} />
            </span>
            <span>
              <span className="block text-sm font-bold text-slate-800">
                Add employee
              </span>
              <span className="text-xs text-slate-500">
                Create a new employee
              </span>
            </span>
          </Link>

          <Link
            to="/attendance"
            className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-blue-300 hover:shadow-sm"
          >
            <span className="rounded-lg bg-emerald-50 p-3 text-emerald-600">
              <CalendarDays size={20} />
            </span>
            <span>
              <span className="block text-sm font-bold text-slate-800">
                Manage attendance
              </span>
              <span className="text-xs text-slate-500">
                Mark employee attendance
              </span>
            </span>
          </Link>

          <Link
            to="/reports"
            className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-blue-300 hover:shadow-sm"
          >
            <span className="rounded-lg bg-violet-50 p-3 text-violet-600">
              <Download size={20} />
            </span>
            <span>
              <span className="block text-sm font-bold text-slate-800">
                View reports
              </span>
              <span className="text-xs text-slate-500">
                Explore management reports
              </span>
            </span>
          </Link>
        </div>
      </section>

    </div>
  );
}
