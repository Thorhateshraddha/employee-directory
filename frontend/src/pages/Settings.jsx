import { useEffect, useState } from "react";
import { Save, Settings2 } from "lucide-react";
import { managementService } from "../services/managementService";
import { getErrorMessage } from "../api/client";
import PageHeading from "../components/common/PageHeading";
const empty = {
  companyName: "",
  email: "",
  phone: "",
  address: "",
  timezone: "Asia/Kolkata",
};
export default function Settings() {
  const [form, setForm] = useState(empty),
    [loading, setLoading] = useState(true),
    [saving, setSaving] = useState(false),
    [error, setError] = useState(""),
    [message, setMessage] = useState("");
  useEffect(() => {
    managementService
      .getSettings()
      .then((x) => setForm({ ...empty, ...x }))
      .catch((e) => setError(getErrorMessage(e)))
      .finally(() => setLoading(false));
  }, []);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");
    try {
      const result = await managementService.saveSettings(form);
      setForm({ ...empty, ...result.data });
      setMessage("Company settings saved successfully.");
    } catch (e) {
      setError(getErrorMessage(e));
    } finally {
      setSaving(false);
    }
  };
  return (
    <div className="space-y-6">
      <PageHeading
        title="Settings"
        description="Manage basic company information for your workspace."
      />
      <form
        onSubmit={submit}
        className="max-w-3xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div className="mb-6 flex items-center gap-3">
          <span className="rounded-xl bg-blue-50 p-3 text-blue-700">
            <Settings2 />
          </span>
          <div>
            <h3 className="font-bold text-slate-800">Company profile</h3>
            <p className="text-xs text-slate-500">
              These details are stored in your PeopleDesk database.
            </p>
          </div>
        </div>
        {error && (
          <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}
        {message && (
          <p className="mb-4 rounded-lg bg-green-50 p-3 text-sm text-green-700">
            {message}
          </p>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            ["companyName", "Company name *", "text"],
            ["email", "Contact email", "email"],
            ["phone", "Contact phone", "tel"],
            ["timezone", "Timezone", "text"],
          ].map(([name, label, type]) => (
            <label key={name} className="text-xs font-semibold text-slate-600">
              {label}
              <input
                required={name === "companyName"}
                type={type}
                name={name}
                value={form[name] || ""}
                onChange={change}
                disabled={loading}
                className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-normal text-slate-800 outline-none focus:border-blue-500"
              />
            </label>
          ))}
        </div>
        <label className="mt-4 block text-xs font-semibold text-slate-600">
          Office address
          <textarea
            name="address"
            rows="3"
            value={form.address || ""}
            onChange={change}
            disabled={loading}
            className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-normal"
          />
        </label>
        <div className="mt-5 flex justify-end">
          <button
            disabled={loading || saving}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-bold text-white disabled:opacity-50"
          >
            <Save size={16} />
            {saving ? "Saving…" : "Save settings"}
          </button>
        </div>
      </form>
    </div>
  );
}
