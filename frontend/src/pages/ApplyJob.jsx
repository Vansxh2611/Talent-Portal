import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getJobById, applyToJob } from '../services/api';

const ApplyJob = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    getJobById(jobId)
      .then((res) => setJob(res.data))
      .catch(() => setError('Job not found.'))
      .finally(() => setLoading(false));
  }, [jobId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!resume) return setError('Please select your resume file.');
    const formData = new FormData();
    formData.append('jobId', jobId);
    formData.append('resume', resume);
    setSubmitting(true);
    setError('');
    try {
      await applyToJob(formData);
      setSuccess('Application submitted successfully! 🎉');
      setTimeout(() => navigate('/my-applications'), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit application.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <svg className="animate-spin h-7 w-7 text-indigo-600" viewBox="0 0 24 24" fill="none">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
      </svg>
    </div>
  );

  return (
    <div className="max-w-xl mx-auto px-4 py-8">
      <button onClick={() => navigate('/')} className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 mb-6 transition-colors">
        ← Back to Jobs
      </button>

      <div className="card p-8">
        <h1 className="text-2xl font-bold text-slate-800 mb-1">Apply for Position</h1>
        <p className="text-slate-500 text-sm mb-6">Submit your resume to apply for this role.</p>

        {/* Job Summary Card */}
        {job && (
          <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                {job.company?.[0]?.toUpperCase()}
              </div>
              <div>
                <h3 className="font-semibold text-slate-800">{job.title}</h3>
                <p className="text-indigo-600 text-sm font-medium">{job.company}</p>
                <div className="flex gap-3 mt-1 flex-wrap">
                  <span className="text-xs text-slate-500">📍 {job.location}</span>
                  {job.salary && <span className="text-xs text-emerald-600">💰 {job.salary}</span>}
                </div>
              </div>
            </div>
          </div>
        )}

        {error && <div className="alert-error mb-4"><span>⚠️</span> {error}</div>}
        {success && <div className="alert-success mb-4"><span>🎉</span> {success}</div>}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="form-label">Upload Resume <span className="text-rose-400">*</span></label>
            <div className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-colors ${
              resume ? 'border-indigo-400 bg-indigo-50' : 'border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/30'
            }`}
              onClick={() => document.getElementById('resume-input').click()}>
              <input
                id="resume-input"
                type="file"
                accept=".pdf,.doc,.docx"
                className="hidden"
                onChange={(e) => { setResume(e.target.files[0]); setError(''); }}
              />
              {resume ? (
                <div>
                  <div className="text-green-500 text-3xl mb-1">✅</div>
                  <p className="text-sm font-medium text-slate-700">{resume.name}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{(resume.size / 1024).toFixed(1)} KB — Click to change</p>
                </div>
              ) : (
                <div>
                  <div className="text-4xl mb-2">📄</div>
                  <p className="text-sm font-medium text-slate-600">Click to upload your resume</p>
                  <p className="text-xs text-slate-400 mt-1">PDF, DOC, DOCX — max 5 MB</p>
                </div>
              )}
            </div>
          </div>

          <div className="flex gap-3 pt-1">
            <button type="submit" className="btn-primary flex-1 justify-center py-3" disabled={submitting || !resume}>
              {submitting ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                  </svg>
                  Submitting…
                </span>
              ) : '🚀 Submit Application'}
            </button>
            <button type="button" className="btn-secondary" onClick={() => navigate('/')}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ApplyJob;
