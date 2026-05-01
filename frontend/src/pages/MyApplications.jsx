import React, { useEffect, useState } from 'react';
import { getMyApplications } from '../services/api';

const statusConfig = {
  applied: { class: 'badge-applied', label: 'Applied', icon: '📨' },
  reviewed: { class: 'badge-reviewed', label: 'Reviewed', icon: '👀' },
  shortlisted: { class: 'badge-shortlisted', label: 'Shortlisted', icon: '⭐' },
  rejected: { class: 'badge-rejected', label: 'Rejected', icon: '❌' },
};

const MyApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyApplications()
      .then((res) => setApplications(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <svg className="animate-spin h-7 w-7 text-indigo-600" viewBox="0 0 24 24" fill="none">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
      </svg>
    </div>
  );

  const stats = {
    total: applications.length,
    shortlisted: applications.filter((a) => a.status === 'shortlisted').length,
    reviewed: applications.filter((a) => a.status === 'reviewed').length,
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="mb-7">
        <h1 className="page-title">My Applications</h1>
        <p className="text-slate-500 text-sm mt-0.5">Track all your job applications in one place.</p>
      </div>

      {applications.length === 0 ? (
        <div className="card p-16 text-center">
          <div className="text-5xl mb-4">📭</div>
          <h3 className="text-lg font-semibold text-slate-700">No applications yet</h3>
          <p className="text-slate-400 text-sm mt-1">Browse jobs and start applying to track them here.</p>
        </div>
      ) : (
        <>
          {/* Stats Row */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            {[
              { label: 'Total Applied', value: stats.total, color: 'text-indigo-600', bg: 'bg-indigo-50' },
              { label: 'Shortlisted', value: stats.shortlisted, color: 'text-emerald-600', bg: 'bg-emerald-50' },
              { label: 'Under Review', value: stats.reviewed, color: 'text-amber-600', bg: 'bg-amber-50' },
            ].map((s) => (
              <div key={s.label} className={`card p-4 ${s.bg} border-transparent`}>
                <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
                <p className="text-xs text-slate-500 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Applications List */}
          <div className="space-y-3">
            {applications.map((app) => {
              const sc = statusConfig[app.status] || statusConfig.applied;
              return (
                <div key={app._id} className="card p-5 flex items-center gap-4 hover:shadow-md transition-shadow">
                  {/* Company Avatar */}
                  <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-lg flex-shrink-0">
                    {app.jobId?.company?.[0]?.toUpperCase() || '?'}
                  </div>

                  {/* Job Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-slate-800 truncate">{app.jobId?.title || 'Job not available'}</h3>
                    <div className="flex gap-3 flex-wrap mt-0.5">
                      <span className="text-sm text-indigo-600 font-medium">{app.jobId?.company}</span>
                      {app.jobId?.location && <span className="text-xs text-slate-400">📍 {app.jobId.location}</span>}
                      {app.jobId?.salary && <span className="text-xs text-slate-400">💰 {app.jobId.salary}</span>}
                    </div>
                  </div>

                  {/* Status */}
                  <div className="flex items-center gap-4">
                    <span className={`badge ${sc.class}`}>{sc.icon} {sc.label}</span>
                    <a
                      href={`http://localhost:5001${app.resumeUrl}`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-secondary btn-sm"
                    >
                      📄 Resume
                    </a>
                    <span className="text-xs text-slate-400 hidden sm:block whitespace-nowrap">
                      {new Date(app.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};

export default MyApplications;
