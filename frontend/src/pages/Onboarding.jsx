
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ClipboardCheck, Users, Clock, CheckCircle2 } from "lucide-react";
import PageHeading from "../components/common/PageHeading";
import { onboardingService } from "../services/onboardingService";
import { getErrorMessage } from "../api/client";

export default function Onboarding() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadRecords() {
    try {
      setError("");
      const data = await onboardingService.getAll();
      setRecords(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRecords();
  }, []);

  const completed = records.filter(
    (item) => item.status === "Completed"
  ).length;

  const inProgress = records.filter(
    (item) => item.status === "In Progress"
  ).length;

  const notStarted = records.filter(
    (item) => item.status === "Not Started"
  ).length;

  const cards = [
    { label: "Total employees", value: records.length, icon: Users },
    { label: "Not started", value: notStarted, icon: Clock },
    { label: "In progress", value: inProgress, icon: ClipboardCheck },
    { label: "Completed", value: completed, icon: CheckCircle2 },
  ];

  return (
    <div className="space-y-6">
      <PageHeading
        title="Employee Onboarding"
        description="Manage joining activities, employee documents and onboarding progress."
      />

      {error && (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">{label}</p>
              <span className="rounded-lg bg-blue-50 p-2 text-blue-700">
                <Icon size={19} />
              </span>
            </div>
            <p className="mt-3 text-3xl font-bold text-slate-800">
              {value}
            </p>
          </div>
        ))}
      </div>

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 p-5">
          <h2 className="font-bold text-slate-800">
            Employee onboarding records
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Select an employee to manage their onboarding.
          </p>
        </div>

        {loading ? (
          <p className="p-8 text-center text-sm text-slate-500">
            Loading onboarding records...
          </p>
        ) : records.length === 0 ? (
          <p className="p-8 text-center text-sm text-slate-500">
            Add employees to your directory to begin onboarding.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="bg-slate-50 text-xs text-slate-500">
                <tr>
                  <th className="px-5 py-4">Employee</th>
                  <th className="px-5 py-4">Department</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Progress</th>
                  <th className="px-5 py-4">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {records.map((item) => {
                  const employee = item.employee;

                  return (
                    <tr key={employee._id} className="hover:bg-slate-50">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-slate-800">
                          {employee.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {employee.email}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {employee.department?.name || "Unassigned"}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            item.status === "Completed"
                              ? "bg-green-50 text-green-700"
                              : item.status === "In Progress"
                                ? "bg-blue-50 text-blue-700"
                                : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-2 w-28 overflow-hidden rounded-full bg-slate-100">
                            <div
                              className="h-full rounded-full bg-blue-600"
                              style={{ width: `${item.progress}%` }}
                            />
                          </div>
                          <span className="text-xs font-semibold text-slate-600">
                            {item.progress}%
                          </span>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <Link
                          to={`/onboarding/${employee._id}`}
                          className="font-semibold text-blue-600 hover:text-blue-800"
                        >
                          Manage →
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
