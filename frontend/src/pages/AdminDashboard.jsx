import React, { useEffect, useState } from 'react';
import { getAdminStats, getAdminUsers, deleteUser, getAdminJobs, deleteAdminJob } from '../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [activeTab, setActiveTab] = useState('users');
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [statsRes, usersRes, jobsRes] = await Promise.all([
        getAdminStats(),
        getAdminUsers(),
        getAdminJobs()
      ]);
      setStats(statsRes.data);
      setUsers(usersRes.data);
      setJobs(jobsRes.data);
    } catch (err) {
      console.error(err);
      alert('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDeleteUser = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await deleteUser(id);
        setUsers(users.filter(u => u._id !== id));
        setStats(s => ({ ...s, totalUsers: s.totalUsers - 1 }));
      } catch (err) {
        alert('Failed to delete user');
      }
    }
  };

  const handleDeleteJob = async (id) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      try {
        await deleteAdminJob(id);
        setJobs(jobs.filter(j => j._id !== id));
        setStats(s => ({ ...s, totalJobs: s.totalJobs - 1 }));
      } catch (err) {
        alert('Failed to delete job');
      }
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
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Admin Dashboard</h1>

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="card p-6 bg-indigo-50 border-transparent">
            <h3 className="text-indigo-600 font-semibold mb-1">Total Users</h3>
            <p className="text-4xl font-bold text-indigo-900">{stats.totalUsers}</p>
          </div>
          <div className="card p-6 bg-emerald-50 border-transparent">
            <h3 className="text-emerald-600 font-semibold mb-1">Total Jobs</h3>
            <p className="text-4xl font-bold text-emerald-900">{stats.totalJobs}</p>
          </div>
          <div className="card p-6 bg-amber-50 border-transparent">
            <h3 className="text-amber-600 font-semibold mb-1">Total Applications</h3>
            <p className="text-4xl font-bold text-amber-900">{stats.totalApplications}</p>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-4 mb-6 border-b border-slate-200">
        <button 
          onClick={() => setActiveTab('users')}
          className={`pb-3 px-2 font-medium text-sm transition-colors border-b-2 ${activeTab === 'users' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
        >
          Manage Users
        </button>
        <button 
          onClick={() => setActiveTab('jobs')}
          className={`pb-3 px-2 font-medium text-sm transition-colors border-b-2 ${activeTab === 'jobs' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
        >
          Manage Jobs
        </button>
      </div>

      {/* Tab Content: Users */}
      {activeTab === 'users' && (
        <div className="card overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
              <tr>
                <th className="py-3 px-4 font-medium sticky top-0">Name</th>
                <th className="py-3 px-4 font-medium sticky top-0">Email</th>
                <th className="py-3 px-4 font-medium sticky top-0">Role</th>
                <th className="py-3 px-4 font-medium sticky top-0 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map(u => (
                <tr key={u._id} className="hover:bg-slate-50/50">
                  <td className="py-3 px-4 font-medium text-slate-800">{u.name}</td>
                  <td className="py-3 px-4 text-slate-500">{u.email}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-md text-xs font-medium uppercase ${
                      u.role === 'admin' ? 'bg-purple-100 text-purple-700' : 
                      u.role === 'recruiter' ? 'bg-indigo-100 text-indigo-700' : 
                      'bg-slate-100 text-slate-700'
                    }`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    {u.role !== 'admin' && (
                      <button onClick={() => handleDeleteUser(u._id)} className="text-rose-500 hover:text-rose-700 font-medium text-xs bg-rose-50 px-2 py-1 rounded">Delete</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab Content: Jobs */}
      {activeTab === 'jobs' && (
        <div className="card overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
              <tr>
                <th className="py-3 px-4 font-medium sticky top-0">Title</th>
                <th className="py-3 px-4 font-medium sticky top-0">Company</th>
                <th className="py-3 px-4 font-medium sticky top-0">Recruiter</th>
                <th className="py-3 px-4 font-medium sticky top-0 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {jobs.map(j => (
                <tr key={j._id} className="hover:bg-slate-50/50">
                  <td className="py-3 px-4 font-medium text-slate-800">{j.title}</td>
                  <td className="py-3 px-4 text-slate-500">{j.company}</td>
                  <td className="py-3 px-4 text-slate-500">{j.recruiterId?.email}</td>
                  <td className="py-3 px-4 text-right">
                    <button onClick={() => handleDeleteJob(j._id)} className="text-rose-500 hover:text-rose-700 font-medium text-xs bg-rose-50 px-2 py-1 rounded">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
