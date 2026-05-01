import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;
  const navLink = (to, label) => (
    <Link
      to={to}
      className={`text-sm font-medium px-3 py-1.5 rounded-lg transition-colors ${
        isActive(to)
          ? 'bg-indigo-50 text-indigo-700'
          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
      }`}
    >
      {label}
    </Link>
  );

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">

        {/* Brand */}
        <Link to="/" className="flex items-center gap-2 font-bold text-xl text-indigo-600 tracking-tight">
          <span className="text-2xl">🏢</span>
          <span>TalentPortal</span>
        </Link>

        {/* Nav links */}
        <div className="flex items-center gap-1">
          {navLink('/', 'All Jobs')}

          {!user && (
            <>
              {navLink('/login', 'Login')}
              <Link to="/register" className="ml-1 btn-primary btn-sm">
                Register
              </Link>
            </>
          )}

          {user?.role === 'candidate' && navLink('/my-applications', 'My Applications')}

          {user?.role === 'recruiter' && (
            <>
              {navLink('/my-jobs', 'My Jobs')}
              <Link to="/create-job" className="ml-1 btn-primary btn-sm">
                + Post Job
              </Link>
            </>
          )}

          {user?.role === 'admin' && navLink('/admin', 'Admin Dashboard')}

          {user && (
            <div className="flex items-center gap-3 ml-3 pl-3 border-l border-slate-200">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 text-sm font-bold uppercase">
                  {user.name?.[0]}
                </div>
                <div className="hidden sm:block">
                  <p className="text-xs font-semibold text-slate-800 leading-tight">{user.name}</p>
                  <p className="text-xs text-slate-400 capitalize">{user.role}</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="text-xs font-medium text-slate-500 hover:text-rose-500 transition-colors px-2 py-1 rounded hover:bg-rose-50"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
