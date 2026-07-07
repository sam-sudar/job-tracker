const STATUS_STYLES = {
  applied: "bg-slate-100 text-slate-700",
  screening: "bg-blue-100 text-blue-700",
  interview: "bg-amber-100 text-amber-700",
  offer: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
};

export default function ApplicationList({ applications, onDelete }) {
  if (applications.length === 0) {
    return (
      <p className="text-slate-500 text-sm">
        No applications yet — add your first one above.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {applications.map((app) => (
        <div
          key={app.id}
          className="flex items-center justify-between bg-white border border-slate-200 rounded-lg px-4 py-3 shadow-sm"
        >
          <div>
            <p className="font-medium text-slate-800">
              {app.role} <span className="text-slate-400">@</span> {app.company}
            </p>
            <p className="text-xs text-slate-500">{app.date_applied}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className={`text-xs font-medium px-2 py-1 rounded-full ${STATUS_STYLES[app.status] ?? ""}`}>
              {app.status}
            </span>
            <button
              onClick={() => onDelete(app.id)}
              className="text-slate-400 hover:text-red-600 text-sm"
              aria-label={`Delete application for ${app.role} at ${app.company}`}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
