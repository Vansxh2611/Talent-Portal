import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getJobById, updateJob } from '../services/api';

const EditJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', company: '', description: '', location: '', salary: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getJobById(id)
      .then((res) => {
        const { title, company, description, location, salary } = res.data;
        setForm({ title, company, description, location, salary: salary || '' });
      })
      .catch(() => setError('Could not load job details.'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      await updateJob(id, form);
      setSuccess('Job updated successfully!');
      setTimeout(() => navigate('/my-jobs'), 1200);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update job.');
    } finally {
      setSaving(false);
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
    <div className="max-w-2xl mx-auto px-4 py-8">
      <button onClick={() => navigate('/my-jobs')} className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 mb-6 transition-colors">
        ← Back to My Jobs
      </button>
      <div className="card p-8">
        <div className="mb-7">
          <h1 className="text-2xl font-bold text-slate-800">Edit Job</h1>
          <p className="text-slate-500 text-sm mt-1">Update the details of your job listing.</p>
        </div>

        {error && <div className="alert-error mb-5"><span>⚠️</span> {error}</div>}
        {success && <div className="alert-success mb-5"><span>✅</span> {success}</div>}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="title" className="form-label">Job Title *</label>
              <input id="title" name="title" value={form.title} onChange={handleChange} className="form-input" required />
            </div>
            <div>
              <label htmlFor="company" className="form-label">Company Name *</label>
              <input id="company" name="company" value={form.company} onChange={handleChange} className="form-input" required />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="location" className="form-label">Location *</label>
              <input id="location" name="location" value={form.location} onChange={handleChange} className="form-input" required />
            </div>
            <div>
              <label htmlFor="salary" className="form-label">Salary</label>
              <input id="salary" name="salary" value={form.salary} onChange={handleChange} className="form-input" />
            </div>
          </div>
          <div>
            <label htmlFor="description" className="form-label">Job Description *</label>
            <textarea id="description" name="description" rows={6}
              value={form.description} onChange={handleChange} className="form-input" required />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" className="btn-primary px-8" disabled={saving}>
              {saving ? 'Saving…' : '💾 Save Changes'}
            </button>
            <button type="button" className="btn-secondary" onClick={() => navigate('/my-jobs')}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditJob;
