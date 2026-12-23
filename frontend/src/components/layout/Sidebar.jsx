// import { NavLink } from "react-router-dom";
// import {
//   LayoutDashboard,
//   Users,
//   ContactRound,
//   Building2,
//   CalendarDays,
//   ChartNoAxesCombined,
//   Settings,
//   History,
// } from "lucide-react";
// const groups = [
//   {
//     label: "WORKSPACE",
//     items: [
//       ["/", "Dashboard", LayoutDashboard, true],
//       ["/employees", "Employees", Users],
//       ["/departments", "Departments", Building2],
//       ["/attendance", "Attendance", CalendarDays],
//     ],
//   },
//   {
//     label: "INSIGHTS",
//     items: [["/reports", "Reports & Analytics", ChartNoAxesCombined]],
//   },
//   {
//     label: "ADMINISTRATION",
//     items: [
//       ["/settings", "Settings", Settings],
//       ["/activity", "Activity Logs", History],
//     ],
//   },
// ];
// export default function Sidebar() {
//   const navClass = ({ isActive }) =>
//     `flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-semibold transition ${isActive ? "bg-blue-50 text-blue-700" : "text-slate-500 hover:bg-slate-50 hover:text-blue-700"}`;
//   return (
//     <aside className="fixed inset-y-0 left-0 z-40 flex w-[238px] flex-col border-r border-slate-200 bg-white px-4 py-6 max-[650px]:static max-[650px]:w-full max-[650px]:min-h-0 max-[650px]:px-3 max-[650px]:py-3">
//       <div className="flex items-center gap-2.5 px-2 pb-8 max-[650px]:pb-3">
//         <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
//           <ContactRound size={21} />
//         </span>
//         <span>
//           <b className="block text-lg font-extrabold text-slate-800">
//             PeopleDesk
//           </b>
//           <small className="text-[9px] font-bold tracking-[1.15px] text-slate-400">
//             PEOPLE MANAGEMENT
//           </small>
//         </span>
//       </div>
//       <nav className="space-y-5 overflow-y-auto">
//         {groups.map((group) => (
//           <div key={group.label}>
//             <p className="mb-2 px-3 text-[10px] font-bold tracking-widest text-slate-400 max-[650px]:hidden">
//               {group.label}
//             </p>
//             <div className="flex flex-col gap-1 max-[650px]:flex-row max-[650px]:flex-wrap">
//               {group.items.map(([to, label, Icon, end]) => (
//                 <NavLink key={to} end={end} to={to} className={navClass}>
//                   <Icon size={17} />
//                   <span>{label}</span>
//                 </NavLink>
//               ))}
//             </div>
//           </div>
//         ))}
//       </nav>
//       <div className="mt-auto rounded-xl bg-blue-50 p-4 text-xs max-[650px]:hidden">
//         <b className="text-slate-800">People operations</b>
//         <p className="mt-1.5 leading-relaxed text-slate-500">
//           Manage your team and keep employee information organised.
//         </p>
//       </div>
//     </aside>
//   );
// }



import { NavLink } from "react-router-dom";
import { History } from "lucide-react";
import {
  LayoutDashboard,
  Users,
  Building2,
  CalendarDays,
  ChartNoAxesCombined,
  Settings,
  Activity,
  ContactRound
} from "lucide-react";

const navClass = ({ isActive }) =>
  `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold transition ${
    isActive
      ? "bg-blue-50 text-blue-700"
      : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
  }`;

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-30 flex h-screen w-[238px] flex-col border-r border-slate-200 bg-white px-4 py-6 max-[650px]:static max-[650px]:h-auto max-[650px]:w-full">

      {/* Logo */}
      <div className="mb-8 flex items-center gap-3 px-2">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
          <ContactRound size={22} />
        </span>

        <div>
          <h2 className="text-lg font-extrabold text-slate-800">
            PeopleDesk
          </h2>
          <p className="text-[9px] font-bold tracking-widest text-slate-400">
            PEOPLE MANAGEMENT
          </p>
        </div>
      </div>

      <p className="mb-3 px-3 text-[10px] font-bold tracking-widest text-slate-400">
        WORKSPACE
      </p>

      <nav className="flex flex-col gap-1">
        <NavLink end to="/" className={navClass}>
          <LayoutDashboard size={18} />
          Dashboard
        </NavLink>

        <NavLink to="/employees" className={navClass}>
          <Users size={18} />
          Employees
        </NavLink>

        <NavLink to="/departments" className={navClass}>
          <Building2 size={18} />
          Departments
        </NavLink>

        <NavLink to="/attendance" className={navClass}>
          <CalendarDays size={18} />
          Attendance
        </NavLink>

        <NavLink to="/reports" className={navClass}>
          <ChartNoAxesCombined size={18} />
          Reports & Analytics
        </NavLink>
      </nav>

      <p className="mb-3 mt-8 px-3 text-[10px] font-bold tracking-widest text-slate-400">
        ADMINISTRATION
      </p>

      <nav className="flex flex-col gap-1">
        <NavLink to="/settings" className={navClass}>
          <Settings size={18} />
          Settings
        </NavLink>

        <NavLink to="/activities" className={navClass}>
          <History size={18} />
          Activity Logs
        </NavLink>
      </nav>

      <div className="mt-auto rounded-xl bg-blue-50 p-4 max-[650px]:hidden">
        <p className="text-sm font-bold text-slate-800">
          PeopleDesk Workspace
        </p>
        <p className="mt-1 text-xs leading-relaxed text-slate-500">
          Manage your employees and organisation in one place.
        </p>
      </div>
    </aside>
  );
}
