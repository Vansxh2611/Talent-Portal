import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createJob } from '../services/api';

const CreateJob = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', company: '', description: '', location: '', salary: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await createJob(form);
      setSuccess('Job posted successfully! Redirecting…');
      setTimeout(() => navigate('/my-jobs'), 1200);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create job.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Back */}
      <button onClick={() => navigate('/my-jobs')} className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 mb-6 transition-colors">
        ← Back to My Jobs
      </button>

      <div className="card p-8">
        <div className="mb-7">
          <h1 className="text-2xl font-bold text-slate-800">Post a New Job</h1>
          <p className="text-slate-500 text-sm mt-1">Fill in the details to publish your job listing.</p>
        </div>

        {error && <div className="alert-error mb-5"><span>⚠️</span> {error}</div>}
        {success && <div className="alert-success mb-5"><span>✅</span> {success}</div>}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="title" className="form-label">Job Title <span className="text-rose-400">*</span></label>
              <input id="title" name="title" placeholder="e.g. Frontend Developer"
                value={form.title} onChange={handleChange} className="form-input" required />
            </div>
            <div>
              <label htmlFor="company" className="form-label">Company Name <span className="text-rose-400">*</span></label>
              <input id="company" name="company" placeholder="e.g. Acme Corp"
                value={form.company} onChange={handleChange} className="form-input" required />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="location" className="form-label">Location <span className="text-rose-400">*</span></label>
              <input id="location" name="location" placeholder="e.g. Mumbai / Remote"
                value={form.location} onChange={handleChange} className="form-input" required />
            </div>
            <div>
              <label htmlFor="salary" className="form-label">Salary <span className="text-slate-400 font-normal">(optional)</span></label>
              <input id="salary" name="salary" placeholder="e.g. ₹6–8 LPA"
                value={form.salary} onChange={handleChange} className="form-input" />
            </div>
          </div>
          <div>
            <label htmlFor="description" className="form-label">Job Description <span className="text-rose-400">*</span></label>
            <textarea id="description" name="description" rows={6}
              placeholder="Describe the role, responsibilities, requirements, and what you're looking for in a candidate…"
              value={form.description} onChange={handleChange} className="form-input" required />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="submit" className="btn-primary px-8" disabled={loading}>
              {loading ? 'Publishing…' : '🚀 Publish Job'}
            </button>
            <button type="button" className="btn-secondary" onClick={() => navigate('/my-jobs')}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateJob;
