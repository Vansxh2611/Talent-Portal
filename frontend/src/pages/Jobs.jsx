import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllJobs } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Jobs = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    getAllJobs()
      .then((res) => setJobs(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = jobs.filter(
    (j) =>
      j.title.toLowerCase().includes(search.toLowerCase()) ||
      j.company.toLowerCase().includes(search.toLowerCase()) ||
      j.location.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="flex flex-col items-center gap-3">
        <svg className="animate-spin h-8 w-8 text-indigo-600" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
        </svg>
        <p className="text-slate-500 text-sm">Loading jobs…</p>
      </div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-2xl p-8 mb-8 text-white">
        <h1 className="text-3xl font-bold mb-1">Find Your Next Opportunity</h1>
        <p className="text-indigo-200 mb-5">{jobs.length} job{jobs.length !== 1 ? 's' : ''} currently available</p>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">🔍</span>
          <input
            type="text"
            placeholder="Search by job title, company, or location…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl text-slate-800 text-sm outline-none focus:ring-2 focus:ring-white/50 shadow-sm"
          />
        </div>
      </div>

      {/* Results info */}
      <div className="flex items-center justify-between mb-5">
        <p className="text-sm text-slate-500">
          {search ? `${filtered.length} result${filtered.length !== 1 ? 's' : ''} for "${search}"` : `${filtered.length} jobs`}
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">🔎</div>
          <h3 className="text-lg font-semibold text-slate-700">No jobs found</h3>
          <p className="text-slate-400 text-sm mt-1">Try a different search term or check back later.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((job) => (
            <div
              key={job._id}
              className="card p-6 flex flex-col gap-3 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group"
            >
              {/* Company initial avatar */}
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-lg flex-shrink-0">
                  {job.company?.[0]?.toUpperCase()}
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-slate-800 leading-tight truncate">{job.title}</h3>
                  <p className="text-indigo-600 text-sm font-medium">{job.company}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1 text-xs text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                  📍 {job.location}
                </span>
                {job.salary && (
                  <span className="inline-flex items-center gap-1 text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                    💰 {job.salary}
                  </span>
                )}
              </div>

              <p className="text-sm text-slate-500 leading-relaxed line-clamp-3 flex-1">{job.description}</p>

              <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-100">
                <span className="text-xs text-slate-400">
                  {new Date(job.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                </span>
                {user?.role === 'candidate' && (
                  <Link to={`/apply/${job._id}`}
                    className="btn-primary btn-sm">
                    Apply Now →
                  </Link>
                )}
                {!user && (
                  <Link to="/login" className="btn-secondary btn-sm">Login to Apply</Link>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Jobs;
