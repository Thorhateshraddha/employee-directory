import { Link } from "react-router-dom";
import { Eye, Pencil, UserRound } from "lucide-react";
import { formatDate } from "../../utils/formatDate";
import StatusBadge from "../common/StatusBadge";

export default function EmployeeTable({ employees, onToggleStatus }) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full border-collapse whitespace-nowrap">
        <thead>
          <tr className="bg-slate-50">
            {["EMPLOYEE", "JOB TITLE", "DEPARTMENT", "JOINING DATE", "STATUS", "ACTIONS"].map((heading) => (
              <th key={heading} className="px-4 py-3 text-left text-[10px] font-bold tracking-wider text-slate-400">
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee._id} className="border-t border-slate-100 transition hover:bg-blue-50/30">
              <td className="min-w-[220px] px-4 py-3.5">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xs font-extrabold text-blue-700">
                    {employee.name?.charAt(0)?.toUpperCase() || <UserRound size={16} />}
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-slate-800">{employee.name}</span>
                    <span className="mt-0.5 block text-xs text-slate-400">{employee.email}</span>
                  </span>
                </div>
              </td>
              <td className="px-4 py-3.5 text-xs font-medium text-slate-600">{employee.jobTitle}</td>
              <td className="px-4 py-3.5 text-xs text-slate-600">{employee.department?.name || "—"}</td>
              <td className="px-4 py-3.5 text-xs text-slate-600">{formatDate(employee.joiningDate)}</td>
              <td className="px-4 py-3.5"><StatusBadge active={employee.isActive} /></td>
              <td className="px-4 py-3.5">
                <div className="flex items-center gap-1.5">
                  <Link to={`/employees/${employee._id}`} title="View employee" aria-label={`View ${employee.name}`} className="rounded-lg border border-slate-200 bg-white p-2 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700">
                    <Eye size={15} />
                  </Link>
                  <Link to={`/employees/${employee._id}/edit`} title="Edit employee" aria-label={`Edit ${employee.name}`} className="rounded-lg border border-slate-200 bg-white p-2 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700">
                    <Pencil size={15} />
                  </Link>
                  <button type="button" onClick={() => onToggleStatus(employee)} className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-[11px] font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700">
                    {employee.isActive ? "Deactivate" : "Activate"}
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
