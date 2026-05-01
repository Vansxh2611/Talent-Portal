import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'candidate' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 6) return setError('Password must be at least 6 characters.');
    setLoading(true);
    try {
      const res = await registerUser(form);
      login(res.data.user, res.data.token);
      if (res.data.user.role === 'recruiter') navigate('/create-job');
      else navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">🚀</div>
          <h1 className="text-3xl font-bold text-slate-800">Create account</h1>
          <p className="text-slate-500 mt-1">Join TalentPortal today — it's free</p>
        </div>

        {/* Role Selector (visual toggle) */}
        <div className="card p-8">
          {/* Role Tabs */}
          <div className="flex rounded-lg bg-slate-100 p-1 mb-6 gap-1">
            {['candidate', 'recruiter'].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setForm({ ...form, role: r })}
                className={`flex-1 py-2 rounded-md text-sm font-semibold transition-all ${
                  form.role === r
                    ? 'bg-white text-indigo-700 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {r === 'candidate' ? '👤 Job Seeker' : '🏢 Recruiter'}
              </button>
            ))}
          </div>

          {error && (
            <div className="alert-error mb-5">
              <span>⚠️</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="form-label">Full Name</label>
              <input id="name" name="name" type="text" placeholder="John Doe"
                value={form.name} onChange={handleChange} className="form-input" required />
            </div>
            <div>
              <label htmlFor="email" className="form-label">Email Address</label>
              <input id="email" name="email" type="email" placeholder="you@example.com"
                value={form.email} onChange={handleChange} className="form-input" required />
            </div>
            <div>
              <label htmlFor="password" className="form-label">Password</label>
              <input id="password" name="password" type="password" placeholder="Min. 6 characters"
                value={form.password} onChange={handleChange} className="form-input" required />
            </div>

            {/* Hidden role field — set by tabs above */}
            <input type="hidden" name="role" value={form.role} />

            <button type="submit" className="btn-primary w-full py-3 text-base mt-2" disabled={loading}>
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                  </svg>
                  Creating account…
                </span>
              ) : `Join as ${form.role === 'recruiter' ? 'Recruiter' : 'Job Seeker'}`}
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-slate-500 mt-5">
          Already have an account?{' '}
          <Link to="/login" className="text-indigo-600 font-semibold hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
