import { ArrowUpRight } from "lucide-react";

export default function StatCard({ label, value, icon: Icon, tone = "blue", helper }) {
  const tones = {
    blue: "bg-blue-50 text-blue-700 ring-blue-100",
    green: "bg-emerald-50 text-emerald-700 ring-emerald-100",
    amber: "bg-amber-50 text-amber-700 ring-amber-100",
    violet: "bg-violet-50 text-violet-700 ring-violet-100",
  };

  return (
    <article className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
            {value}
          </p>
        </div>
        <span className={`flex h-11 w-11 items-center justify-center rounded-xl ring-1 ${tones[tone] || tones.blue}`}>
          <Icon size={21} strokeWidth={2} />
        </span>
      </div>
      <div className="mt-4 flex items-center gap-1.5 border-t border-slate-100 pt-3 text-xs text-slate-500">
        <ArrowUpRight size={14} className="text-emerald-600" />
        <span>{helper || "Current records in PeopleDesk"}</span>
      </div>
    </article>
  );
}
