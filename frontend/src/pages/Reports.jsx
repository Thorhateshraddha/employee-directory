import { useEffect, useState } from "react";
import {
  Users,
  UserCheck,
  UserX,
  Building2,
  ChartNoAxesColumnIncreasing,
} from "lucide-react";
import { managementService } from "../services/managementService";
import { getErrorMessage } from "../api/client";
import PageHeading from "../components/common/PageHeading";
export default function Reports() {
  const [data, setData] = useState(null),
    [error, setError] = useState(""),
    [loading, setLoading] = useState(true);
  useEffect(() => {
    managementService
      .reports()
      .then(setData)
      .catch((e) => setError(getErrorMessage(e)))
      .finally(() => setLoading(false));
  }, []);
  const s = data?.summary || {};
  const cards = [
    ["Total employees", s.totalEmployees, Users],
    ["Active employees", s.activeEmployees, UserCheck],
    ["Inactive employees", s.inactiveEmployees, UserX],
    ["Departments", s.totalDepartments, Building2],
  ];
  const max = Math.max(1, ...(data?.departments || []).map((x) => x.count));
  return (
    <div className="space-y-6">
      <PageHeading
        title="Reports & Analytics"
        description="A live overview of your workforce data."
      />
      {error && (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}
      {loading ? (
        <p className="py-12 text-center text-sm text-slate-500">
          Preparing reports…
        </p>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {cards.map(([label, value, Icon]) => (
              <div
                key={label}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-slate-500">
                    {label}
                  </p>
                  <span className="rounded-lg bg-blue-50 p-2 text-blue-700">
                    <Icon size={18} />
                  </span>
                </div>
                <p className="mt-3 text-3xl font-extrabold text-slate-800">
                  {value ?? 0}
                </p>
              </div>
            ))}
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-5 flex items-center gap-2">
                <ChartNoAxesColumnIncreasing
                  className="text-blue-600"
                  size={19}
                />
                <h3 className="font-bold text-slate-800">
                  Employees by department
                </h3>
              </div>
              {data?.departments?.length ? (
                data.departments.map((row) => (
                  <div key={row.name} className="mb-4">
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="font-semibold text-slate-700">
                        {row.name}
                      </span>
                      <span className="text-slate-500">{row.count}</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-blue-600"
                        style={{ width: `${(row.count / max) * 100}%` }}
                      />
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-slate-500">
                  No department data yet.
                </p>
              )}
            </section>
            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="mb-5 font-bold text-slate-800">
                Monthly new joiners
              </h3>
              {data?.monthlyJoining?.length ? (
                data.monthlyJoining.map((row) => (
                  <div
                    key={row.month}
                    className="flex items-center justify-between border-b border-slate-100 py-3 text-sm"
                  >
                    <span className="text-slate-600">{row.month}</span>
                    <span className="font-bold text-slate-800">
                      {row.count}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-sm text-slate-500">
                  No joining records available.
                </p>
              )}
              <p className="mt-4 text-xs text-slate-400">
                Based on employee joining dates stored in the database.
              </p>
            </section>
          </div>
        </>
      )}
    </div>
  );
}
