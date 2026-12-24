
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { onboardingService } from "../services/onboardingService";
import { getErrorMessage } from "../api/client";

export default function OnboardingDetails() {
  const { employeeId } = useParams();

  const [data, setData] = useState(null);
  const [contact, setContact] = useState({
    name: "",
    relationship: "",
    phone: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function loadData() {
    try {
      const result = await onboardingService.getByEmployee(employeeId);
      setData(result);
      setContact(result.onboarding.emergencyContact);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, [employeeId]);

  function updateChecklist(id, completed) {
    setData((current) => ({
      ...current,
      onboarding: {
        ...current.onboarding,
        checklist: current.onboarding.checklist.map((item) =>
          item._id === id ? { ...item, completed } : item
        ),
      },
    }));
  }

  function updateDocument(id, status) {
    setData((current) => ({
      ...current,
      onboarding: {
        ...current.onboarding,
        documents: current.onboarding.documents.map((item) =>
          item._id === id ? { ...item, status } : item
        ),
      },
    }));
  }

  async function handleSave(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const payload = {
        checklist: data.onboarding.checklist.map((item) => ({
          _id: item._id,
          completed: item.completed,
        })),
        documents: data.onboarding.documents.map((item) => ({
          _id: item._id,
          status: item.status,
        })),
        emergencyContact: contact,
      };

      const result = await onboardingService.update(employeeId, payload);

      setData((current) => ({
        ...current,
        onboarding: result.data,
      }));

      setSuccess("Onboarding information saved successfully.");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p className="p-8 text-center text-slate-500">Loading onboarding...</p>;
  }

  if (!data) {
    return <p className="p-8 text-center text-red-600">{error || "Employee not found."}</p>;
  }

  const { employee, onboarding } = data;

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <Link
        to="/onboarding"
        className="text-sm font-semibold text-blue-600 hover:text-blue-800"
      >
        ← Back to onboarding
      </Link>

      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h1 className="text-2xl font-bold text-slate-800">
          {employee.name}
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          {employee.jobTitle} · {employee.department?.name || "Unassigned"}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <span className="text-sm font-semibold text-slate-600">
            {onboarding.status}
          </span>
          <span className="text-sm font-bold text-blue-700">
            {onboarding.progress}% completed
          </span>
        </div>

        <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-blue-600 transition-all"
            style={{ width: `${onboarding.progress}%` }}
          />
        </div>
      </div>

      {error && (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {success && (
        <div className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
          {success}
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="mb-4 font-bold text-slate-800">
            Joining checklist
          </h2>

          <div className="space-y-4">
            {onboarding.checklist.map((item) => (
              <label
                key={item._id}
                className="flex cursor-pointer items-center gap-3 text-sm text-slate-700"
              >
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={(event) =>
                    updateChecklist(item._id, event.target.checked)
                  }
                  className="h-4 w-4 accent-blue-600"
                />
                <span>{item.title}</span>
              </label>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="mb-4 font-bold text-slate-800">
            Document verification
          </h2>

          <div className="space-y-4">
            {onboarding.documents.map((doc) => (
              <label
                key={doc._id}
                className="grid gap-2 text-sm text-slate-600 sm:grid-cols-2 sm:items-center"
              >
                <span>{doc.name}</span>
                <select
                  value={doc.status}
                  onChange={(event) =>
                    updateDocument(doc._id, event.target.value)
                  }
                  className="h-10 rounded-lg border border-slate-200 px-3 text-sm"
                >
                  <option>Pending</option>
                  <option>Submitted</option>
                  <option>Verified</option>
                  <option>Rejected</option>
                </select>
              </label>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="mb-4 font-bold text-slate-800">
            Emergency contact
          </h2>

          <div className="grid gap-4 sm:grid-cols-3">
            <input
              value={contact.name}
              onChange={(e) =>
                setContact({ ...contact, name: e.target.value })
              }
              placeholder="Contact name"
              className="h-10 rounded-lg border border-slate-200 px-3 text-sm"
            />

            <input
              value={contact.relationship}
              onChange={(e) =>
                setContact({ ...contact, relationship: e.target.value })
              }
              placeholder="Relationship"
              className="h-10 rounded-lg border border-slate-200 px-3 text-sm"
            />

            <input
              value={contact.phone}
              onChange={(e) =>
                setContact({ ...contact, phone: e.target.value })
              }
              placeholder="Phone number"
              className="h-10 rounded-lg border border-slate-200 px-3 text-sm"
            />
          </div>
        </section>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save onboarding"}
          </button>
        </div>
      </form>
    </div>
  );
}
