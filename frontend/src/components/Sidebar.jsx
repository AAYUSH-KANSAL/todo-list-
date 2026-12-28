import React from 'react';
import { NavLink } from 'react-router-dom';

// Fixed left sidebar navigation
const Sidebar = () => (
  <aside className="tf-sidebar">
    <h5 className="fw-bold px-4 pb-3 mb-0">TASKFLOW</h5>
    <NavLink to="/dashboard" className="tf-nav-link">Dashboard</NavLink>
    <NavLink to="/tasks" className="tf-nav-link">Tasks</NavLink>
    <NavLink to="/profile" className="tf-nav-link">Profile</NavLink>
    <div className="mt-auto px-4 small text-white-50">
      <div className="text-white fw-semibold">TaskFlow</div>© 2024 All rights reserved.
    </div>
  </aside>
);

export default Sidebar;
