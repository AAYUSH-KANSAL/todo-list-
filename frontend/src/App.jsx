import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import DashboardPage from './pages/DashboardPage';
import TasksPage from './pages/TasksPage';
import ProfilePage from './pages/ProfilePage';

function App() {
  return (
    <div>
      <Sidebar />
      <div className="tf-main">
        {/* Topbar */}
        <header className="tf-topbar d-flex justify-content-between align-items-center">
          <input className="form-control" style={{ maxWidth: 320 }} placeholder="Search tasks, projects..." />
          <span className="fw-medium">John Doe</span>
        </header>

        {/* Routes */}
        <main className="p-4">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/tasks" element={<TasksPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
