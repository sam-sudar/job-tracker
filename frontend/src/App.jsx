import { useEffect, useState } from "react";
import { listApplications, createApplication, deleteApplication } from "./api";
import ApplicationForm from "./components/ApplicationForm";
import ApplicationList from "./components/ApplicationList";

export default function App() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    refresh();
  }, []);

  async function refresh() {
    try {
      setLoading(true);
      const data = await listApplications();
      setApplications(data);
      setError(null);
    } catch (err) {
      setError("Couldn't reach the backend. Is it running on port 8000?");
    } finally {
      setLoading(false);
    }
  }

  async function handleCreate(data) {
    await createApplication(data);
    await refresh();
  }

  async function handleDelete(id) {
    await deleteApplication(id);
    await refresh();
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-2xl mx-auto px-4 py-10 flex flex-col gap-6">
        <header>
          <h1 className="text-2xl font-bold text-slate-900">Job Application Tracker</h1>
          <p className="text-sm text-slate-500">Phase 1: core CRUD, no AI matching yet.</p>
        </header>

        <ApplicationForm onCreated={handleCreate} />

        {error && (
          <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">
            {error}
          </p>
        )}

        {loading ? (
          <p className="text-sm text-slate-500">Loading...</p>
        ) : (
          <ApplicationList applications={applications} onDelete={handleDelete} />
        )}
      </div>
    </div>
  );
}
