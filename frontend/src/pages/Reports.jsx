
import { useEffect, useState } from "react";
import * as XLSX from "xlsx";

import {
  Users,
  UserCheck,
  UserX,
  Building2,
  ChartNoAxesColumnIncreasing,
  FileSpreadsheet,
  FileText,
} from "lucide-react";

import { managementService } from "../services/managementService";
import { getErrorMessage } from "../api/client";
import PageHeading from "../components/common/PageHeading";

export default function Reports() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  // Export states
  const [reportType, setReportType] = useState("employees");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [exporting, setExporting] = useState(false);
  const [exportError, setExportError] = useState("");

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

  const max = Math.max(
    1,
    ...(data?.departments || []).map((x) => x.count)
  );

  // Export Excel or CSV
  const handleExport = async (format) => {
    try {
      setExporting(true);
      setExportError("");

      if (startDate && endDate && startDate > endDate) {
        setExportError("Start date cannot be after end date.");
        return;
      }

      const rows = await managementService.exportReport({
        type: reportType,
        startDate,
        endDate,
      });

      if (!rows || rows.length === 0) {
        setExportError("No records found for the selected filters.");
        return;
      }

      const worksheet = XLSX.utils.json_to_sheet(rows);
      const workbook = XLSX.utils.book_new();

      XLSX.utils.book_append_sheet(workbook, worksheet, "Report");

      const fileName = `${reportType}-report-${new Date()
        .toISOString()
        .slice(0, 10)}`;

      if (format === "excel") {
        XLSX.writeFile(workbook, `${fileName}.xlsx`);
      } else {
        const csv = XLSX.utils.sheet_to_csv(worksheet);

        const blob = new Blob(["\uFEFF" + csv], {
          type: "text/csv;charset=utf-8;",
        });

        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = `${fileName}.csv`;
        link.click();

        window.URL.revokeObjectURL(url);
      }
    } catch (error) {
      setExportError(getErrorMessage(error));
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="space-y-6">

      <PageHeading
        title="Reports & Analytics"
        description="A live overview of your workforce data."
      />

      {/* Export Reports Section */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4">
          <h3 className="font-bold text-slate-800">
            Export Reports
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Download your workforce data in Excel or CSV format.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Report type
            </label>

            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
            >
              <option value="employees">Employee Report</option>
              <option value="attendance">Attendance Report</option>
              <option value="departments">Department Report</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Start date
            </label>

            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              End date
            </label>

            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

        </div>

        {exportError && (
          <p className="mt-3 text-sm text-red-600">
            {exportError}
          </p>
        )}

        <div className="mt-5 flex flex-wrap gap-3">

          <button
            onClick={() => handleExport("excel")}
            disabled={exporting}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            <FileSpreadsheet size={17} />
            {exporting ? "Preparing..." : "Export Excel"}
          </button>

          <button
            onClick={() => handleExport("csv")}
            disabled={exporting}
            className="flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
          >
            <FileText size={17} />
            {exporting ? "Preparing..." : "Download CSV"}
          </button>

        </div>
      </section>

      {/* Existing Error Message */}
      {error && (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Existing Reports */}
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

            {/* Department Analytics */}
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

                      <span className="text-slate-500">
                        {row.count}
                      </span>
                    </div>

                    <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-blue-600"
                        style={{
                          width: `${(row.count / max) * 100}%`,
                        }}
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

            {/* Monthly Joining Analytics */}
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
                    <span className="text-slate-600">
                      {row.month}
                    </span>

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
