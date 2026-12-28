import React, { useEffect, useState } from 'react';
import { createTask, getTasks, toggleTaskStatus } from '../api/taskApi';
import Pagination from '../components/Pagination';
import TaskModal from '../components/TaskModal';

const fmt = (d) => (d ? new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '-');
const pill = (val) => `pill-${val.toLowerCase().replace(/\s+/g, '')}`;

const DashboardPage = () => {
  const [tasks, setTasks] = useState([]);
  const [priority, setPriority] = useState('All');
  const [status, setStatus] = useState('All');
  const [page, setPage] = useState(1);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    getTasks().then(setTasks).catch((err) => alert(err.message));
  }, []);

  const doneCount = tasks.filter((t) => t.simpleStatus === 'Done').length;
  const filtered = tasks.filter(
    (t) =>
      (priority === 'All' || t.priority === priority) &&
      (status === 'All' || t.simpleStatus === status)
  );
  const visible = filtered.slice((page - 1) * 5, page * 5);

  const handleToggle = async (t) => {
    const next = t.simpleStatus === 'Done' ? 'Pending' : 'Done';
    const updated = await toggleTaskStatus(t._id, next);
    setTasks(tasks.map((item) => (item._id === updated._id ? updated : item)));
  };

  const handleAdd = async (form) => {
    const created = await createTask(form);
    setTasks([...tasks, created]);
  };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="fw-bold mb-0">Good Morning, John!</h4>
          <small className="text-muted">Here&apos;s what&apos;s happening with your tasks today.</small>
        </div>
        <button className="btn tf-btn" onClick={() => setShowModal(true)}>Add New Task</button>
      </div>

      {/* Stat Cards */}
      <div className="row g-3 mb-4">
        {[
          ['Total Tasks', tasks.length, '#2563eb', 'All tasks assigned'],
          ['Completed Tasks', doneCount, '#16a34a', 'Tasks completed'],
          ['Pending Tasks', tasks.length - doneCount, '#d97706', 'Tasks pending'],
        ].map(([label, count, color, sub]) => (
          <div className="col-md-4" key={label}>
            <div className="tf-card" style={{ borderLeft: `4px solid ${color}` }}>
              <small className="text-muted fw-medium">{label}</small>
              <div className="fs-2 fw-bold my-1" style={{ color }}>{count}</div>
              <small className="text-muted">{sub}</small>
            </div>
          </div>
        ))}
      </div>

      {/* Task Table */}
      <div className="tf-card">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
          <h6 className="fw-semibold fs-5 mb-0">Task List</h6>
          <div className="d-flex gap-2">
            <select className="form-select" style={{ width: 140 }} value={priority} onChange={(e) => { setPriority(e.target.value); setPage(1); }}>
              <option value="All">All Priority</option><option>High</option><option>Medium</option><option>Low</option>
            </select>
            <select className="form-select" style={{ width: 140 }} value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
              <option value="All">All Status</option><option>Pending</option><option>Done</option>
            </select>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead className="table-light">
              <tr><th>#</th><th>Task Name</th><th>Priority</th><th>Status</th><th>Due Date</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {visible.map((t, i) => (
                <tr key={t._id}>
                  <td className="text-muted">{(page - 1) * 5 + i + 1}</td>
                  <td className="fw-medium">{t.name}</td>
                  <td><span className={`tf-pill ${pill(t.priority)}`}>{t.priority}</span></td>
                  <td><span className={`tf-pill ${pill(t.simpleStatus)}`}>{t.simpleStatus}</span></td>
                  <td>{fmt(t.dueDate)}</td>
                  <td>
                    <button className="btn btn-sm btn-outline-primary" onClick={() => handleToggle(t)}>
                      {t.simpleStatus === 'Done' ? 'Mark as Pending' : 'Mark as Done'}
                    </button>
                  </td>
                </tr>
              ))}
              {visible.length === 0 && (
                <tr><td colSpan="6" className="text-center text-muted py-4">No tasks found.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <Pagination page={page} total={filtered.length} onChange={setPage} />
      </div>

      <TaskModal show={showModal} onClose={() => setShowModal(false)} onSave={handleAdd} />
    </>
  );
};

export default DashboardPage;
