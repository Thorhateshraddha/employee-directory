
import { useEffect, useState } from "react";
import {
  History,
  RefreshCw,
  Search,
  User,
  Building2,
  CalendarDays,
  Activity,
  AlertCircle,
} from "lucide-react";

import { managementService } from "../services/managementService";
import { getErrorMessage } from "../api/client";
import PageHeading from "../components/common/PageHeading";

export default function ActivityLogs() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const load = async () => {
    setRefreshing(true);
    setError("");

    try {
      const data = await managementService.activities(100);
      setRows(Array.isArray(data) ? data : []);
    } catch (e) {
      setError(getErrorMessage(e));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filteredRows = rows.filter((row) => {
    const text = [
      row.action,
      row.entityType,
      row.entityName,
      row.details,
    ]
      .join(" ")
      .toLowerCase();

    return text.includes(search.toLowerCase());
  });

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const value = new Date(date);

    if (Number.isNaN(value.getTime())) {
      return "Date unavailable";
    }

    return value.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getIcon = (type) => {
    if (type === "Employee") return User;
    if (type === "Department") return Building2;
    if (type === "Attendance") return CalendarDays;
    return Activity;
  };

  return (
    <div className="space-y-6">
      <PageHeading
        title="Activity Logs"
        description="Track important actions and changes made in your PeopleDesk workspace."
        action={
          <button
            onClick={load}
            disabled={refreshing}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-60"
          >
            <RefreshCw
              size={15}
              className={refreshing ? "animate-spin" : ""}
            />
            Refresh
          </button>
        }
      />

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">
              Total activities loaded
            </p>
            <History className="text-blue-600" size={21} />
          </div>
          <h2 className="mt-3 text-3xl font-bold text-slate-800">
            {rows.length}
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Latest 100 recorded events
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">
              Employee activities
            </p>
            <User className="text-indigo-600" size={21} />
          </div>
          <h2 className="mt-3 text-3xl font-bold text-slate-800">
            {rows.filter((r) => r.entityType === "Employee").length}
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Employee-related events
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">
              Attendance activities
            </p>
            <CalendarDays className="text-emerald-600" size={21} />
          </div>
          <h2 className="mt-3 text-3xl font-bold text-slate-800">
            {rows.filter((r) => r.entityType === "Attendance").length}
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Attendance-related events
          </p>
        </div>
      </div>

      {/* Activity list */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
          <div>
            <h3 className="font-bold text-slate-800">
              Recent Activity
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              A history of actions performed in your workspace.
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search activities..."
              className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {error && (
          <div className="m-5 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            <AlertCircle size={17} className="mt-0.5 shrink-0" />
            <div>
              <p className="font-semibold">Unable to load activity logs</p>
              <p className="mt-1">{error}</p>
              <button
                onClick={load}
                className="mt-2 font-semibold underline"
              >
                Try again
              </button>
            </div>
          </div>
        )}

        {loading ? (
          <div className="py-16 text-center text-sm text-slate-500">
            Loading activity logs...
          </div>
        ) : filteredRows.length > 0 ? (
          <div className="divide-y divide-slate-100 px-5">
            {filteredRows.map((row) => {
              const Icon = getIcon(row.entityType);

              return (
                <div
                  key={row._id}
                  className="flex gap-4 py-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                    <Icon size={18} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-sm font-semibold text-slate-800">
                        {row.action || "Workspace activity"}
                      </h4>

                      {row.entityType && (
                        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold text-slate-600">
                          {row.entityType}
                        </span>
                      )}
                    </div>

                    <p className="mt-1 text-sm text-slate-600">
                      {row.entityName || "Workspace"}
                    </p>

                    {row.details && (
                      <p className="mt-1 text-xs text-slate-500">
                        {row.details}
                      </p>
                    )}

                    <p className="mt-2 text-xs text-slate-400">
                      {formatDate(row.createdAt)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="px-5 py-16 text-center">
            <History
              size={36}
              className="mx-auto mb-3 text-slate-300"
            />
            <h3 className="font-semibold text-slate-700">
              {search ? "No matching activities" : "No activity recorded yet"}
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              {search
                ? "Try another search term."
                : "Employee, department and attendance changes will appear here when recorded."}
            </p>
          </div>
        )}

        <div className="border-t border-slate-100 bg-slate-50 px-5 py-3">
          <p className="text-xs text-slate-500">
            Showing {filteredRows.length} of {rows.length} activities
          </p>
        </div>
      </section>
    </div>
  );
}
