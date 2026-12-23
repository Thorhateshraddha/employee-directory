
// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import {
//   Users,
//   UserCheck,
//   UserX,
//   Building2,
//   Plus,
// } from "lucide-react";

// import { employeeService } from "../services/employeeService";
// import { departmentService } from "../services/departmentService";
// import { getErrorMessage } from "../api/client";
// import { formatDate } from "../utils/formatDate";

// import StatCard from "../components/dashboard/StatCard";
// import Alert from "../components/common/Alert";
// import Loading from "../components/common/Loading";

// export default function Dashboard() {
//   const [stats, setStats] = useState({
//     total: 0,
//     active: 0,
//     inactive: 0,
//     departments: 0,
//   });

//   const [recent, setRecent] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     Promise.all([
//       employeeService.list({ page: 1, limit: 100 }),
//       departmentService.list(),
//     ])
//       .then(([result, departments]) => {
//         const rows = result.data || [];
//         const activeCount = rows.filter((row) => row.isActive).length;

//         setStats({
//           total: result.pagination?.total ?? rows.length,
//           active: activeCount,
//           inactive: rows.length - activeCount,
//           departments: departments.length,
//         });

//         setRecent(rows.slice(0, 5));
//       })
//       .catch((err) => setError(getErrorMessage(err)))
//       .finally(() => setLoading(false));
//   }, []);

//   if (loading) {
//     return <Loading label="Loading dashboard..." />;
//   }

//   return (
//     <div className="grid gap-5">

//       {/* Welcome Section */}
//       <div className="flex items-center justify-between gap-4 flex-wrap">
//         <div>
//           <span className="text-[10px] font-bold tracking-[1.15px] text-gray-400 uppercase">
//             Your Company at a Glance
//           </span>

//           <h2 className="text-2xl font-extrabold text-slate-800 mt-1.5">
//             Welcome to your workspace
//           </h2>

//           <p className="text-xs text-gray-500 mt-1.5">
//             Manage employee information in one place.
//           </p>
//         </div>

//         <Link
//           to="/employees/new"
//           className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2.5 rounded-lg transition-colors shadow-sm"
//         >
//           <Plus size={16} />
//           Add employee
//         </Link>
//       </div>

//       {/* Error Alert */}
//       <Alert>{error}</Alert>

//       {/* Statistics */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-[15px]">
//         <StatCard
//           label="Total employees"
//           value={stats.total}
//           icon={Users}
//         />

//         <StatCard
//           label="Active employees"
//           value={stats.active}
//           icon={UserCheck}
//         />

//         <StatCard
//           label="Inactive employees"
//           value={stats.inactive}
//           icon={UserX}
//         />

//         <StatCard
//           label="Departments"
//           value={stats.departments}
//           icon={Building2}
//         />
//       </div>

//       {/* Recent Employees */}
//       <section className="bg-white border border-gray-200 rounded-xl shadow-sm p-5">

//         <div className="flex items-center justify-between gap-3 mb-4">
//           <div>
//             <h3 className="text-sm font-bold text-slate-800">
//               Recently added employees
//             </h3>

//             <p className="text-xs text-gray-500 mt-1">
//               Latest employee records.
//             </p>
//           </div>

//           <Link
//             to="/employees"
//             className="text-xs font-bold text-blue-600 hover:text-blue-800 whitespace-nowrap"
//           >
//             View all →
//           </Link>
//         </div>

//         {recent.length ? (
//           recent.map((employee) => (
//             <div
//               className="flex items-center gap-3 py-3 border-t border-gray-100 flex-wrap sm:flex-nowrap"
//               key={employee._id}
//             >
//               {/* Employee Initial */}
//               <span className="w-[34px] h-[34px] rounded-full bg-indigo-50 text-blue-700 flex items-center justify-center font-bold text-sm shrink-0">
//                 {employee.name?.charAt(0)?.toUpperCase()}
//               </span>

//               {/* Employee Information */}
//               <div className="flex-1 min-w-[130px] grid gap-[3px]">
//                 <b className="text-xs text-slate-800">
//                   {employee.name}
//                 </b>

//                 <small className="text-[10px] text-gray-500">
//                   {employee.jobTitle} · {employee.department?.name || "—"}
//                 </small>
//               </div>

//               {/* Date */}
//               <small className="text-[10px] text-gray-500">
//                 {formatDate(employee.createdAt || employee.joiningDate)}
//               </small>

//               {/* Status */}
//               <span
//                 className={`text-[10px] font-bold px-2 py-[5px] rounded-full whitespace-nowrap ${
//                   employee.isActive
//                     ? "bg-green-50 text-green-700"
//                     : "bg-orange-50 text-orange-700"
//                 }`}
//               >
//                 {employee.isActive ? "Active" : "Inactive"}
//               </span>
//             </div>
//           ))
//         ) : (
//           <div className="text-center py-9 px-4 text-xs text-gray-500">
//             No employees added yet. Use “Add employee” to create your first
//             record.
//           </div>
//         )}
//       </section>
//     </div>
//   );
// }


import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  UserCheck,
  UserX,
  Building2,
  Plus,
  ArrowRight,
  BriefcaseBusiness,
} from "lucide-react";

import { employeeService } from "../services/employeeService";
import { departmentService } from "../services/departmentService";
import { getErrorMessage } from "../api/client";
import { formatDate } from "../utils/formatDate";
import StatCard from "../components/dashboard/StatCard";
import Alert from "../components/common/Alert";
import Loading from "../components/common/Loading";
import StatusBadge from "../components/common/StatusBadge";

export default function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    inactive: 0,
    departments: 0,
  });
  const [recent, setRecent] = useState([]);
  const [departmentStats, setDepartmentStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;

    Promise.all([
      employeeService.list({ page: 1, limit: 100 }),
      departmentService.list(),
    ])
      .then(([result, departments]) => {
        if (!mounted) return;

        const rows = result.data || [];
        const activeCount = rows.filter((row) => row.isActive).length;
        const departmentRows = (departments || []).map((department) => ({
          name: department.name,
          count: rows.filter((employee) => employee.department?._id === department._id).length,
        }));

        setStats({
          total: result.pagination?.total ?? rows.length,
          active: activeCount,
          inactive: rows.length - activeCount,
          departments: (departments || []).length,
        });
        setRecent(rows.slice(0, 5));
        setDepartmentStats(departmentRows);
      })
      .catch((err) => {
        if (mounted) setError(getErrorMessage(err));
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  if (loading) return <Loading label="Preparing your workspace..." />;

  const maxDepartmentCount = Math.max(1, ...departmentStats.map((item) => item.count));

  return (
    <div className="space-y-7">
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 px-6 py-7 text-white shadow-lg shadow-blue-900/10 sm:px-8">
        <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border-[28px] border-white/10" />
        <div className="pointer-events-none absolute -bottom-24 right-36 h-48 w-48 rounded-full bg-white/5" />
        <div className="relative flex flex-wrap items-center justify-between gap-5">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-100">People management overview</p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">Welcome to your workspace</h2>
            <p className="mt-2 text-sm text-blue-100">A clear view of your team, employee records and departments.</p>
          </div>
          <Link
            to="/employees/new"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-blue-700 shadow-sm transition hover:bg-blue-50"
          >
            <Plus size={17} /> Add employee
          </Link>
        </div>
      </section>

      <Alert>{error}</Alert>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900">Workforce snapshot</h3>
            <p className="mt-1 text-xs text-slate-500">Employee and department totals</p>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">Overview</span>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Total employees" value={stats.total} icon={Users} tone="blue" helper="All employee records" />
          <StatCard label="Active employees" value={stats.active} icon={UserCheck} tone="green" helper="Currently active" />
          <StatCard label="Inactive employees" value={stats.inactive} icon={UserX} tone="amber" helper="Currently inactive" />
          <StatCard label="Departments" value={stats.departments} icon={Building2} tone="violet" helper="Available departments" />
        </div>
      </section>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.35fr_1fr]">
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Recently added employees</h3>
              <p className="mt-1 text-xs text-slate-500">The latest employee records</p>
            </div>
            <Link to="/employees" className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:text-blue-900">
              View directory <ArrowRight size={14} />
            </Link>
          </div>

          {recent.length ? (
            <div className="divide-y divide-slate-100">
              {recent.map((employee) => (
                <Link key={employee._id} to={`/employees/${employee._id}`} className="flex items-center gap-3 px-5 py-4 transition hover:bg-slate-50">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-extrabold text-blue-700">
                    {employee.name?.charAt(0)?.toUpperCase()}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-bold text-slate-800">{employee.name}</span>
                    <span className="mt-0.5 block truncate text-xs text-slate-500">{employee.jobTitle} · {employee.department?.name || "No department"}</span>
                  </span>
                  <span className="hidden text-xs text-slate-400 sm:block">{formatDate(employee.createdAt || employee.joiningDate)}</span>
                  <StatusBadge active={employee.isActive} />
                </Link>
              ))}
            </div>
          ) : (
            <div className="px-5 py-12 text-center">
              <Users className="mx-auto text-slate-300" size={30} />
              <p className="mt-3 text-sm font-semibold text-slate-700">No employees yet</p>
              <p className="mt-1 text-xs text-slate-500">Add your first employee to get started.</p>
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-700"><BriefcaseBusiness size={19} /></span>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Department distribution</h3>
              <p className="mt-1 text-xs text-slate-500">Employees by department</p>
            </div>
          </div>
          <div className="space-y-4">
            {departmentStats.map((department) => (
              <div key={department.name}>
                <div className="mb-1.5 flex items-center justify-between gap-3 text-xs">
                  <span className="font-semibold text-slate-700">{department.name}</span>
                  <span className="font-bold tabular-nums text-slate-500">{department.count}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-500 transition-all" style={{ width: `${(department.count / maxDepartmentCount) * 100}%` }} />
                </div>
              </div>
            ))}
            {!departmentStats.length && <p className="py-8 text-center text-xs text-slate-500">No department data available.</p>}
          </div>
          <div className="mt-5 rounded-xl bg-slate-50 p-3 text-xs text-slate-500">
            Department totals are calculated from the employee records currently loaded.
          </div>
        </section>
      </div>
    </div>
  );
}
