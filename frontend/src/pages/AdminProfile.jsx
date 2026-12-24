
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  UserRound,
  Mail,
  Phone,
  BriefcaseBusiness,
  Building2,
  Save,
  Camera,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";

import PageHeading from "../components/common/PageHeading";
import { profileService } from "../services/profileService";
import { getErrorMessage } from "../api/client";

const emptyProfile = {
  name: "",
  email: "",
  phone: "",
  designation: "Administrator",
  department: "Administration",
  avatarUrl: "",
};

export default function AdminProfile() {
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState(emptyProfile);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    profileService
      .getProfile()
      .then((data) => setForm({ ...emptyProfile, ...data }))
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  const change = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const goBack = () => {
    navigate(location.state?.from || "/", { replace: true });
  };

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");

    try {
      const result = await profileService.updateProfile(form);

      setForm({ ...emptyProfile, ...result.data });
      setMessage("Your profile has been updated successfully!");

      // Show success notification before returning to the previous page.
      window.setTimeout(() => {
        navigate(location.state?.from || "/", {
          replace: true,
          state: { profileUpdated: true },
        });
      }, 1800);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const initials = form.name
    ? form.name
        .trim()
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0].toUpperCase())
        .join("")
    : "A";

  return (
    <div className="space-y-6">
      <PageHeading
        title="My Profile"
        description="Manage your personal administrator information."
        action={
          <button
            type="button"
            onClick={goBack}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
          >
            <ArrowLeft size={16} />
            Back
          </button>
        }
      />

      {message && (
        <div className="flex items-center gap-3 rounded-lg border border-green-200 bg-green-50 p-4 text-sm font-semibold text-green-700">
          <CheckCircle2 size={20} />
          {message}
        </div>
      )}

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        {/* Profile overview */}
        <section className="h-fit rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm">
          <div className="relative mx-auto mb-4 h-28 w-28">
            {form.avatarUrl ? (
              <img
                src={form.avatarUrl}
                alt="Admin profile"
                className="h-28 w-28 rounded-full border-4 border-blue-50 object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            ) : (
              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-blue-100 text-3xl font-extrabold text-blue-700">
                {initials}
              </div>
            )}

            <span className="absolute bottom-0 right-0 rounded-full bg-blue-600 p-2 text-white">
              <Camera size={15} />
            </span>
          </div>

          <h2 className="text-lg font-bold text-slate-800">
            {form.name || "Admin User"}
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            {form.designation}
          </p>

          <span className="mt-3 inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
            Administrator
          </span>

          <p className="mt-4 break-all text-xs text-slate-400">
            {form.email}
          </p>
        </section>

        {/* Editable information */}
        <form
          onSubmit={submit}
          className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="rounded-xl bg-blue-50 p-3 text-blue-700">
              <UserRound size={21} />
            </span>

            <div>
              <h3 className="font-bold text-slate-800">
                Personal Information
              </h3>
              <p className="text-xs text-slate-500">
                Update your administrator details.
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {[
              ["name", "Full name", "text", UserRound],
              ["email", "Email address", "email", Mail],
              ["phone", "Phone number", "tel", Phone],
              ["designation", "Designation", "text", BriefcaseBusiness],
              ["department", "Department", "text", Building2],
              ["avatarUrl", "Profile image URL", "url", Camera],
            ].map(([name, label, type, Icon]) => (
              <label
                key={name}
                className="text-xs font-semibold text-slate-600"
              >
                {label}
                <div className="relative mt-1.5">
                  <Icon
                    size={16}
                    className="absolute left-3 top-3 text-slate-400"
                  />
                  <input
                    required={name === "name" || name === "email"}
                    type={type}
                    name={name}
                    value={form[name] || ""}
                    onChange={change}
                    disabled={loading || saving}
                    placeholder={`Enter ${label.toLowerCase()}`}
                    className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm font-normal outline-none focus:border-blue-500 disabled:bg-slate-50"
                  />
                </div>
              </label>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={goBack}
              className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading || saving}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700 disabled:opacity-50"
            >
              <Save size={16} />
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
