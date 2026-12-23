import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Building2, X } from "lucide-react";
import { departmentService } from "../services/departmentService";
import { getErrorMessage } from "../api/client";
import PageHeading from "../components/common/PageHeading";
export default function Departments() {
  const [rows, setRows] = useState([]),
    [loading, setLoading] = useState(true),
    [error, setError] = useState(""),
    [message, setMessage] = useState("");
  const [form, setForm] = useState({ name: "", description: "" }),
    [editing, setEditing] = useState(null),
    [saving, setSaving] = useState(false);
  const load = async () => {
    try {
      setError("");
      setRows(await departmentService.list());
    } catch (e) {
      setError(getErrorMessage(e));
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    load();
  }, []);
  const reset = () => {
    setForm({ name: "", description: "" });
    setEditing(null);
  };
  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");
    try {
      if (editing) await departmentService.update(editing, form);
      else await departmentService.create(form);
      setMessage(editing ? "Department updated." : "Department created.");
      reset();
      await load();
    } catch (e) {
      setError(getErrorMessage(e));
    } finally {
      setSaving(false);
    }
  };
  const edit = (row) => {
    setEditing(row._id);
    setForm({ name: row.name, description: row.description || "" });
  };
  const remove = async (row) => {
    if (
      !window.confirm(
        `Delete ${row.name}? Departments with employees cannot be deleted.`,
      )
    )
      return;
    try {
      await departmentService.remove(row._id);
      setMessage("Department deleted.");
      await load();
    } catch (e) {
      setError(getErrorMessage(e));
    }
  };
  return (
    <div className="space-y-6">
      <PageHeading
        title="Departments"
        description="Organise teams and see how employees are distributed."
        action={
          <span className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
            {rows.length} departments
          </span>
        }
      />
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}
      {message && (
        <div className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
          {message}
        </div>
      )}
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="mb-4 font-bold text-slate-800">
            Department directory
          </h3>
          {loading ? (
            <p className="py-8 text-center text-sm text-slate-500">
              Loading departments…
            </p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {rows.map((row) => (
                <article
                  key={row._id}
                  className="rounded-xl border border-slate-200 p-4 transition hover:border-blue-200 hover:shadow-sm"
                >
                  <div className="flex items-start justify-between">
                    <span className="rounded-lg bg-blue-50 p-2 text-blue-700">
                      <Building2 size={20} />
                    </span>
                    <div className="flex gap-1">
                      <button
                        onClick={() => edit(row)}
                        aria-label="Edit department"
                        className="rounded-md p-2 text-slate-500 hover:bg-slate-100"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => remove(row)}
                        aria-label="Delete department"
                        className="rounded-md p-2 text-red-500 hover:bg-red-50"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <h4 className="mt-3 font-bold text-slate-800">{row.name}</h4>
                  <p className="mt-1 min-h-10 text-xs text-slate-500">
                    {row.description || "No description added."}
                  </p>
                  <p className="mt-3 text-xs font-semibold text-blue-700">
                    {row.employeeCount || 0} employees
                  </p>
                </article>
              ))}
            </div>
          )}
          {!loading && !rows.length && (
            <p className="py-8 text-center text-sm text-slate-500">
              No departments found.
            </p>
          )}
        </section>
        <form
          onSubmit={submit}
          className="h-fit rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-bold text-slate-800">
              {editing ? "Edit department" : "Add department"}
            </h3>
            {editing && (
              <button type="button" onClick={reset} className="text-slate-400">
                <X size={18} />
              </button>
            )}
          </div>
          <label className="mb-1 block text-xs font-semibold text-slate-600">
            Department name *
          </label>
          <input
            required
            minLength="2"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g. Engineering"
            className="mb-4 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
          />
          <label className="mb-1 block text-xs font-semibold text-slate-600">
            Description
          </label>
          <textarea
            rows="4"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="What does this team do?"
            className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
          />
          <button
            disabled={saving}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-700 disabled:opacity-60"
          >
            <Plus size={16} />
            {saving ? "Saving…" : editing ? "Save changes" : "Add department"}
          </button>
        </form>
      </div>
    </div>
  );
}
