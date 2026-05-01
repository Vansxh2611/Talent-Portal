import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getMyJobs, deleteJob } from '../services/api';

const MyJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    getMyJobs()
      .then((res) => setJobs(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this job listing? Applicants will also lose access.')) return;
    setDeletingId(id);
    try {
      await deleteJob(id);
      setJobs((prev) => prev.filter((j) => j._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete job.');
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <svg className="animate-spin h-7 w-7 text-indigo-600" viewBox="0 0 24 24" fill="none">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
      </svg>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-7">
        <div>
          <h1 className="page-title">My Job Listings</h1>
          <p className="text-slate-500 text-sm mt-0.5">{jobs.length} active posting{jobs.length !== 1 ? 's' : ''}</p>
        </div>
        <Link to="/create-job" className="btn-primary">+ Post New Job</Link>
      </div>

      {jobs.length === 0 ? (
        <div className="card p-16 text-center">
          <div className="text-5xl mb-4">📋</div>
          <h3 className="text-lg font-semibold text-slate-700">No jobs posted yet</h3>
          <p className="text-slate-400 text-sm mt-1 mb-5">Create your first listing to start finding talent.</p>
          <Link to="/create-job" className="btn-primary">Post Your First Job</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {jobs.map((job) => (
            <div key={job._id} className="card p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-lg flex-shrink-0">
                    {job.company?.[0]?.toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800">{job.title}</h3>
                    <p className="text-indigo-600 text-sm font-medium">{job.company}</p>
                  </div>
                </div>
                <span className="text-xs text-slate-400 whitespace-nowrap">
                  {new Date(job.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
                </span>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                <span className="text-xs text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">📍 {job.location}</span>
                {job.salary && <span className="text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">💰 {job.salary}</span>}
              </div>

              <p className="text-sm text-slate-500 line-clamp-2 mb-4">{job.description}</p>

              <div className="flex gap-2 pt-3 border-t border-slate-100">
                <Link to={`/applicants/${job._id}`} className="btn-secondary btn-sm flex-1 justify-center">
                  👥 View Applicants
                </Link>
                <button onClick={() => navigate(`/edit-job/${job._id}`)} className="btn-secondary btn-sm px-3">
                  ✏️
                </button>
                <button
                  onClick={() => handleDelete(job._id)}
                  className="btn-danger btn-sm px-3"
                  disabled={deletingId === job._id}
                >
                  {deletingId === job._id ? '…' : '🗑'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyJobs;
