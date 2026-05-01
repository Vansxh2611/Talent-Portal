import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getApplicantsForJob, getJobById, updateApplicationStatus } from '../services/api';

const statusConfig = {
  applied:     { class: 'badge-applied',     label: 'Applied' },
  reviewed:    { class: 'badge-reviewed',    label: 'Reviewed' },
  shortlisted: { class: 'badge-shortlisted', label: 'Shortlisted' },
  rejected:    { class: 'badge-rejected',    label: 'Rejected' },
};

const Applicants = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getApplicantsForJob(jobId), getJobById(jobId)])
      .then(([appRes, jobRes]) => {
        setApplications(appRes.data);
        setJob(jobRes.data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [jobId]);

  if (loading) return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <svg className="animate-spin h-7 w-7 text-indigo-600" viewBox="0 0 24 24" fill="none">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
      </svg>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <button onClick={() => navigate('/my-jobs')} className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 mb-6 transition-colors">
        ← Back to My Jobs
      </button>

      {/* Job Header */}
      {job && (
        <div className="card p-5 mb-6 flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-xl">
            {job.company?.[0]?.toUpperCase()}
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800">{job.title}</h1>
            <p className="text-indigo-600 text-sm font-medium">{job.company}</p>
            <div className="flex gap-3 mt-0.5">
              <span className="text-xs text-slate-400">📍 {job.location}</span>
              {job.salary && <span className="text-xs text-slate-400">💰 {job.salary}</span>}
            </div>
          </div>
          <div className="ml-auto text-right">
            <p className="text-2xl font-bold text-slate-800">{applications.length}</p>
            <p className="text-xs text-slate-400">Applicant{applications.length !== 1 ? 's' : ''}</p>
          </div>
        </div>
      )}

      {applications.length === 0 ? (
        <div className="card p-16 text-center">
          <div className="text-5xl mb-4">📭</div>
          <h3 className="text-lg font-semibold text-slate-700">No applicants yet</h3>
          <p className="text-slate-400 text-sm mt-1">Share your job listing to attract candidates.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {applications.map((app, i) => {
            const sc = statusConfig[app.status] || statusConfig.applied;
            return (
              <div key={app._id} className="card p-5 flex items-center gap-4 hover:shadow-md transition-shadow">
                {/* Index */}
                <span className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-xs font-semibold text-slate-400 flex-shrink-0">
                  {i + 1}
                </span>

                {/* Avatar */}
                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold flex-shrink-0">
                  {app.candidateId?.name?.[0]?.toUpperCase() || '?'}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-800">{app.candidateId?.name || 'Unknown'}</p>
                  <p className="text-sm text-slate-400">{app.candidateId?.email || '—'}</p>
                </div>

                {/* Status + Resume + Date */}
                <div className="flex items-center gap-4">
                  <select 
                    className={`badge cursor-pointer appearance-none outline-none border-none pr-6 ${sc.class}`}
                    value={app.status}
                    onChange={async (e) => {
                      const newStatus = e.target.value;
                      try {
                        await updateApplicationStatus(app._id, newStatus);
                        setApplications(apps => apps.map(a => a._id === app._id ? { ...a, status: newStatus } : a));
                      } catch(err) {
                        alert('Failed to update status');
                      }
                    }}
                  >
                    <option value="applied">Applied</option>
                    <option value="reviewed">Reviewed</option>
                    <option value="shortlisted">Shortlisted</option>
                    <option value="rejected">Rejected</option>
                  </select>
                  <a
                    href={`http://localhost:5001${app.resumeUrl}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary btn-sm"
                  >
                    📄 Resume
                  </a>
                  <span className="text-xs text-slate-400 hidden sm:block whitespace-nowrap">
                    {new Date(app.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Applicants;
