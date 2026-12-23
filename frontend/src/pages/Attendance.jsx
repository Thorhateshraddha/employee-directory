import { useEffect, useState } from "react";
import { CalendarCheck, Save } from "lucide-react";
import { employeeService } from "../services/employeeService";
import { managementService } from "../services/managementService";
import { getErrorMessage } from "../api/client";
import PageHeading from "../components/common/PageHeading";
const today = () => new Date().toLocaleDateString("en-CA");
export default function Attendance() {
  const [employees, setEmployees] = useState([]),
    [rows, setRows] = useState([]),
    [date, setDate] = useState(today()),
    [employee, setEmployee] = useState(""),
    [status, setStatus] = useState("Present"),
    [note, setNote] = useState(""),
    [error, setError] = useState(""),
    [message, setMessage] = useState(""),
    [saving, setSaving] = useState(false);
  const load = async (d) => {
    try {
      setError("");
      const [people, records] = await Promise.all([
        employeeService.list({ page: 1, limit: 100 }),
        managementService.attendance({ date: d }),
      ]);
      setEmployees(people.data || []);
      setRows(records || []);
    } catch (e) {
      setError(getErrorMessage(e));
    }
  };
  useEffect(() => {
    load(date);
  }, [date]);
  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");
    try {
      await managementService.saveAttendance({ employee, date, status, note });
      setMessage("Attendance saved successfully.");
      setNote("");
      await load(date);
    } catch (e) {
      setError(getErrorMessage(e));
    } finally {
      setSaving(false);
    }
  };
  return (
    <div className="space-y-6">
      <PageHeading
        title="Attendance"
        description="Record and review daily employee attendance."
      />
      <div className="grid gap-5 lg:grid-cols-[360px_minmax(0,1fr)]">
        {" "}
        <form
          onSubmit={save}
          className="h-fit rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div className="mb-4 flex items-center gap-2">
            <CalendarCheck className="text-blue-600" />
            <h3 className="font-bold text-slate-800">Mark attendance</h3>
          </div>
          <label className="mb-1 block text-xs font-semibold text-slate-600">
            Date
          </label>
          <input
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="mb-4 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm"
          />
          <label className="mb-1 block text-xs font-semibold text-slate-600">
            Employee
          </label>
          <select
            required
            value={employee}
            onChange={(e) => setEmployee(e.target.value)}
            className="mb-4 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm"
          >
            <option value="">Select employee</option>
            {employees.map((p) => (
              <option key={p._id} value={p._id}>
                {p.name}
              </option>
            ))}
          </select>
          <label className="mb-1 block text-xs font-semibold text-slate-600">
            Attendance status
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="mb-4 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm"
          >
            {["Present", "Absent", "Leave", "Work From Home"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
          <label className="mb-1 block text-xs font-semibold text-slate-600">
            Note (optional)
          </label>
          <textarea
            rows="3"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm"
            placeholder="Add a note"
          />
          <button
            disabled={saving || !employee}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-bold text-white disabled:opacity-50"
          >
            <Save size={16} />
            {saving ? "Saving…" : "Save attendance"}
          </button>
        </form>
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-slate-800">Attendance register</h3>
              <p className="mt-1 text-xs text-slate-500">Records for {date}</p>
            </div>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
              {rows.length} records
            </span>
          </div>
          {error && (
            <p className="mb-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}
          {message && (
            <p className="mb-3 rounded-lg bg-green-50 p-3 text-sm text-green-700">
              {message}
            </p>
          )}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[500px] text-left text-sm">
              <thead className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="p-3">Employee</th>
                  <th className="p-3">Job title</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Note</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row._id} className="border-t border-slate-100">
                    <td className="p-3 font-semibold text-slate-800">
                      {row.employee?.name || "Unknown"}
                    </td>
                    <td className="p-3 text-slate-500">
                      {row.employee?.jobTitle || "—"}
                    </td>
                    <td className="p-3">
                      <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                        {row.status}
                      </span>
                    </td>
                    <td className="p-3 text-slate-500">{row.note || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {!rows.length && (
            <p className="py-10 text-center text-sm text-slate-500">
              No attendance records for this date.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
