import { useState } from "react";

export default function ApplicationForm({ onCreated }) {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [link, setLink] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!company.trim() || !role.trim()) return;
    setSubmitting(true);
    setError(null);
    try {
      await onCreated({ company, role, link: link || null, status: "applied" });
      setCompany("");
      setRole("");
      setLink("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 bg-white p-4 rounded-lg shadow-sm border border-slate-200">
      <h2 className="text-lg font-semibold text-slate-800">Add application</h2>
      <div className="flex gap-3">
        <input
          className="flex-1 border border-slate-300 rounded px-3 py-2 text-sm"
          placeholder="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
        <input
          className="flex-1 border border-slate-300 rounded px-3 py-2 text-sm"
          placeholder="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />
      </div>
      <input
        className="border border-slate-300 rounded px-3 py-2 text-sm"
        placeholder="Job link (optional)"
        value={link}
        onChange={(e) => setLink(e.target.value)}
      />
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={submitting}
        className="self-start bg-slate-900 text-white text-sm font-medium px-4 py-2 rounded hover:bg-slate-700 disabled:opacity-50"
      >
        {submitting ? "Adding..." : "Add application"}
      </button>
    </form>
  );
}
