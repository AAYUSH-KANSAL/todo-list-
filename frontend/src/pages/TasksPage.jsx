import React, { useEffect, useState } from 'react';
import { createTask, deleteTask, getTasks, updateTask } from '../api/taskApi';
import Pagination from '../components/Pagination';
import TaskModal from '../components/TaskModal';

const TABS = ['All', 'To Do', 'In Progress', 'Review', 'Done'];
const fmt = (d) => (d ? new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '-');
const pill = (val) => `pill-${val.toLowerCase().replace(/\s+/g, '')}`;

const TasksPage = () => {
  const [tasks, setTasks] = useState([]);
  const [tab, setTab] = useState('All');
  const [search, setSearch] = useState('');
  const [priority, setPriority] = useState('All');
  const [status, setStatus] = useState('All');
  const [page, setPage] = useState(1);
  const [modalTask, setModalTask] = useState(undefined); // undefined = closed, null = add, object = edit
  const [menuId, setMenuId] = useState(null);

  useEffect(() => {
    getTasks().then(setTasks).catch((err) => alert(err.message));
  }, []);

  const count = (t) => (t === 'All' ? tasks.length : tasks.filter((x) => x.detailedStatus === t).length);

  const filtered = tasks.filter(
    (t) =>
      (tab === 'All' || t.detailedStatus === tab) &&
      (priority === 'All' || t.priority === priority) &&
      (status === 'All' || t.detailedStatus === status) &&
      t.name.toLowerCase().includes(search.toLowerCase())
  );
  const visible = filtered.slice((page - 1) * 5, page * 5);

  const handleSave = async (form) => {
    if (modalTask) {
      const updated = await updateTask(modalTask._id, form);
      setTasks(tasks.map((x) => (x._id === updated._id ? updated : x)));
    } else {
      setTasks([...tasks, await createTask(form)]);
    }
  };

  const handleDelete = async (id) => {
    setMenuId(null);
    if (!window.confirm('Delete this task?')) return;
    await deleteTask(id);
    setTasks(tasks.filter((x) => x._id !== id));
  };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="fw-bold mb-0">Tasks</h4>
          <small className="text-muted">Manage and organize all your tasks in one place.</small>
        </div>
        <button className="btn tf-btn" onClick={() => setModalTask(null)}>Add New Task</button>
      </div>

      {/* Filters */}
      <div className="tf-card mb-3">
        <div className="row g-2">
          <div className="col-md-5">
            <input className="form-control" placeholder="Search tasks by name..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
          </div>
          <div className="col-md-3">
            <select className="form-select" value={priority} onChange={(e) => { setPriority(e.target.value); setPage(1); }}>
              <option value="All">All Priority</option><option>High</option><option>Medium</option><option>Low</option>
            </select>
          </div>
          <div className="col-md-4">
            <select className="form-select" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
              <option value="All">All Status</option><option>To Do</option><option>In Progress</option><option>Review</option><option>Done</option>
            </select>
          </div>
        </div>
      </div>

      {/* Status Tabs */}
      <div className="border-bottom mb-3 d-flex flex-wrap gap-1">
        {TABS.map((t) => (
          <button key={t} className={`tf-tab ${tab === t ? 'active' : ''}`} onClick={() => { setTab(t); setPage(1); }}>
            {t === 'All' ? `All Tasks (${count(t)})` : `${t} (${count(t)})`}
          </button>
        ))}
      </div>

      {/* Task Cards */}
      {visible.map((t) => (
        <div key={t._id} className={`tf-task-card bar-${t.priority.toLowerCase()} d-flex flex-wrap justify-content-between align-items-center gap-3`}>
          <div>
            <div className="fw-semibold">{t.name}</div>
            <small className="text-muted">{t.description}</small>
          </div>

          <div className="d-flex flex-wrap align-items-center gap-3">
            <span className={`tf-pill ${pill(t.priority)}`}>{t.priority}</span>
            <small>{fmt(t.dueDate)}</small>
            <div className="d-flex align-items-center gap-2">
              <div className="tf-track"><div className="tf-fill" style={{ width: `${t.progress}%` }} /></div>
              <small className="text-muted">{t.progress}%</small>
            </div>
            <span className={`tf-pill ${pill(t.detailedStatus)}`}>{t.detailedStatus}</span>

            <div className="position-relative">
              <button className="btn btn-sm btn-light" onClick={() => setMenuId(menuId === t._id ? null : t._id)}>⋮</button>
              {menuId === t._id && (
                <div className="card shadow-sm position-absolute end-0 mt-1" style={{ width: 100, zIndex: 10 }}>
                  <button className="btn btn-sm text-start" onClick={() => { setMenuId(null); setModalTask(t); }}>Edit</button>
                  <button className="btn btn-sm text-start text-danger border-top" onClick={() => handleDelete(t._id)}>Delete</button>
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
      {visible.length === 0 && <div className="tf-card text-center text-muted py-4">No tasks found.</div>}

      <Pagination page={page} total={filtered.length} onChange={setPage} />

      <TaskModal show={modalTask !== undefined} task={modalTask} onClose={() => setModalTask(undefined)} onSave={handleSave} />
    </>
  );
};

export default TasksPage;
