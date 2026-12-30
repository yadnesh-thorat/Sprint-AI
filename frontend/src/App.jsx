import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import RouteSeo from './components/RouteSeo';
import Upload from './pages/Upload';
import Team from './pages/Team';
import Board from './pages/Board';
import Backlog from './pages/Backlog';
import Roadmap from './pages/Roadmap';
import MyTasks from './pages/MyTasks';
import Reports from './pages/Reports';
import SpecsHistory from './pages/SpecsHistory';
import SamplePdf from './pages/SamplePdf';
import Settings from './pages/Settings';
import Login from './pages/Login';
import Register from './pages/Register';
import Landing from './pages/Landing';

import Admin from './pages/Admin';

const RequireAuth = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return null;
  return user ? children : <Navigate to="/login" state={{ from: location }} replace />;
};

const RequireSuperAdmin = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return null;
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;
  if (!user.isSuperAdmin) return <Navigate to="/board" replace />;
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <RouteSeo />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          <Route path="/dashboard" element={
            <RequireAuth>
               <Layout><Upload /></Layout>
            </RequireAuth>
          } />
          <Route path="/upload" element={
            <RequireAuth>
               <Layout><Upload /></Layout>
            </RequireAuth>
          } />
          <Route path="/team" element={
            <RequireAuth>
              <Layout><Team /></Layout>
            </RequireAuth>
          } />
          <Route path="/board" element={
            <RequireAuth>
              <Layout><Board /></Layout>
            </RequireAuth>
          } />
          <Route path="/backlog" element={
            <RequireAuth>
              <Layout><Backlog /></Layout>
            </RequireAuth>
          } />
          <Route path="/roadmap" element={
            <RequireAuth>
              <Layout><Roadmap /></Layout>
            </RequireAuth>
          } />
          <Route path="/my-tasks" element={
            <RequireAuth>
              <Layout><MyTasks /></Layout>
            </RequireAuth>
          } />
          <Route path="/reports" element={
            <RequireAuth>
              <Layout><Reports /></Layout>
            </RequireAuth>
          } />
          <Route path="/specs" element={
            <RequireAuth>
              <Layout><SpecsHistory /></Layout>
            </RequireAuth>
          } />
          <Route path="/sample-pdf" element={
            <RequireAuth>
              <Layout><SamplePdf /></Layout>
            </RequireAuth>
          } />
          <Route path="/settings" element={
            <RequireAuth>
              <Layout><Settings /></Layout>
            </RequireAuth>
          } />
          <Route path="/admin" element={
            <RequireSuperAdmin>
              <Layout><Admin /></Layout>
            </RequireSuperAdmin>
          } />
          {/* Publicly Shareable Board Link */}
          <Route path="/board/:projectId" element={
            <Layout><Board /></Layout>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
