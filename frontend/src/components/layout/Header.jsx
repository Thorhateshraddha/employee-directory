
import { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { UserRound, ChevronDown } from "lucide-react";
import { profileService } from "../../services/profileService";

export default function Header() {
  const location = useLocation();
  const path = location.pathname;

  const [profile, setProfile] = useState({
    name: "Admin Workspace",
    designation: "PeopleDesk administrator",
    avatarUrl: "",
  });

  useEffect(() => {
    profileService
      .getProfile()
      .then((data) => {
        setProfile(data);
      })
      .catch((error) => {
        console.error("Unable to load admin profile:", error);
      });
  }, [location.key]);

  const titles = {
    "/": "Dashboard",
    "/employees": "Employees",
    "/departments": "Departments",
    "/attendance": "Attendance",
    "/reports": "Reports & Analytics",
    "/settings": "Settings",
    "/activities": "Activity Logs",
    "/profile": "My Profile",
  };

  const title =
    titles[path] ||
    (path.endsWith("/new")
      ? "Add Employee"
      : path.endsWith("/edit")
        ? "Edit Employee"
        : path.startsWith("/employees/")
          ? "Employee Details"
          : "PeopleDesk");

  const initials = profile.name
    ? profile.name
        .trim()
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0].toUpperCase())
        .join("")
    : "A";

  const previousPage =
    path === "/profile"
      ? location.state?.from || "/"
      : path;

  return (
    <header className="sticky top-0 z-30 flex min-h-[76px] w-full items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-5 py-3 backdrop-blur sm:px-8">
      <div className="min-w-0">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
          People Management
        </p>

        <h1 className="mt-1 text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
          {title}
        </h1>
      </div>

      <Link
        to="/profile"
        state={{ from: previousPage }}
        className="group flex items-center gap-3 rounded-xl p-2 transition hover:bg-blue-50"
        title="Open admin profile"
      >
        <span className="hidden text-right sm:block">
          <span className="block text-xs font-bold text-slate-800">
            {profile.name || "Admin Workspace"}
          </span>

          <span className="mt-0.5 block text-[10px] text-slate-400">
            {profile.designation || "PeopleDesk administrator"}
          </span>
        </span>

        {profile.avatarUrl ? (
          <img
            src={profile.avatarUrl}
            alt="Admin"
            className="h-10 w-10 rounded-full border-2 border-blue-100 object-cover"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-sm font-extrabold text-blue-700 ring-4 ring-blue-50/70 group-hover:bg-blue-100">
            {initials || <UserRound size={19} />}
          </span>
        )}

        <ChevronDown size={15} className="text-slate-400" />
      </Link>
    </header>
  );
}
