import { useLocation } from "react-router-dom";
import { Bell } from "lucide-react";

export default function Header() {
  const path = useLocation().pathname;

  const title =
    path === "/"
      ? "Dashboard"
      : path.endsWith("/new")
        ? "Add Employee"
        : path.endsWith("/edit")
          ? "Edit Employee"
          : path.split("/").length > 2
            ? "Employee Details"
            : "Employees";

  return (
    <header className="sticky top-0 z-30 flex min-h-[76px] w-full items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-5 py-3 backdrop-blur sm:px-8">
      <div className="min-w-0">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">People Management</p>
        <h1 className="mt-1 text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">{title}</h1>
      </div>
      <div className="flex items-center gap-3">
        <span className="hidden text-right sm:block">
          <span className="block text-xs font-bold text-slate-800">Admin Workspace</span>
          <span className="mt-0.5 block text-[10px] text-slate-400">PeopleDesk administrator</span>
        </span>
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-sm font-extrabold text-blue-700 ring-4 ring-blue-50/70">A</span>
      </div>
    </header>
  );
}
