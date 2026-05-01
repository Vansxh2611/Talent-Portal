import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Jobs from './pages/Jobs';
import ApplyJob from './pages/ApplyJob';
import MyApplications from './pages/MyApplications';
import CreateJob from './pages/CreateJob';
import EditJob from './pages/EditJob';
import MyJobs from './pages/MyJobs';
import Applicants from './pages/Applicants';
import AdminDashboard from './pages/AdminDashboard'; // ADDED THIS LINE

// Protected Route wrapper
const ProtectedRoute = ({ children, role }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to="/" replace />;
  return children;
};

const AppRoutes = () => {
  const { user } = useAuth();

  return (
    <>
      <Navbar />
      <div className="min-h-screen">
        <Routes>
          {/* Public */}
          <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
          <Route path="/register" element={user ? <Navigate to="/" /> : <Register />} />

          {/* Public job listing */}
          <Route path="/" element={<Jobs />} />

          {/* Candidate routes */}
          <Route path="/apply/:jobId" element={
            <ProtectedRoute role="candidate"><ApplyJob /></ProtectedRoute>
          } />
          <Route path="/my-applications" element={
            <ProtectedRoute role="candidate"><MyApplications /></ProtectedRoute>
          } />

          {/* Recruiter routes */}
          <Route path="/create-job" element={
            <ProtectedRoute role="recruiter"><CreateJob /></ProtectedRoute>
          } />
          <Route path="/edit-job/:id" element={
            <ProtectedRoute role="recruiter"><EditJob /></ProtectedRoute>
          } />
          <Route path="/my-jobs" element={
            <ProtectedRoute role="recruiter"><MyJobs /></ProtectedRoute>
          } />
          <Route path="/applicants/:jobId" element={
            <ProtectedRoute role="recruiter"><Applicants /></ProtectedRoute>
          } />

          {/* Admin routes */}
          <Route path="/admin" element={
            <ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>
          } />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;
