import React, { useEffect, useState } from 'react';

const EMPTY = {
  name: '',
  description: '',
  priority: 'Medium',
  detailedStatus: 'To Do',
  simpleStatus: 'Pending',
  dueDate: '',
  progress: 0,
};

// Shared Add / Edit task modal
const TaskModal = ({ show, task, onClose, onSave }) => {
  const [form, setForm] = useState(EMPTY);

  useEffect(() => {
    if (!show) return;
    setForm(
      task
        ? { ...task, dueDate: task.dueDate ? task.dueDate.slice(0, 10) : '' }
        : EMPTY
    );
  }, [show, task]);

  if (!show) return null;

  const set = (e) =>
    setForm({ ...form, [e.target.name]: e.target.name === 'progress' ? +e.target.value : e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    await onSave(form);
    onClose();
  };

  return (
    <>
      <div className="modal-backdrop fade show" />
      <div className="modal d-block" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
          <form className="modal-content" onSubmit={submit}>
            <div className="modal-header">
              <h5 className="modal-title">{task ? 'Edit Task' : 'Add New Task'}</h5>
              <button type="button" className="btn-close" onClick={onClose} />
            </div>
            <div className="modal-body d-flex flex-column gap-3">
              <input name="name" className="form-control" placeholder="Task Name *" value={form.name} onChange={set} required />
              <input name="description" className="form-control" placeholder="Description" value={form.description} onChange={set} />
              <div className="row g-2">
                <div className="col">
                  <select name="priority" className="form-select" value={form.priority} onChange={set}>
                    <option>High</option><option>Medium</option><option>Low</option>
                  </select>
                </div>
                <div className="col">
                  <input type="date" name="dueDate" className="form-control" value={form.dueDate} onChange={set} required />
                </div>
              </div>
              <div className="row g-2">
                <div className="col">
                  <select name="detailedStatus" className="form-select" value={form.detailedStatus} onChange={set}>
                    <option>To Do</option><option>In Progress</option><option>Review</option><option>Done</option>
                  </select>
                </div>
                <div className="col">
                  <select name="simpleStatus" className="form-select" value={form.simpleStatus} onChange={set}>
                    <option>Pending</option><option>Done</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="form-label small mb-0">Progress: {form.progress}%</label>
                <input type="range" name="progress" className="form-range" min="0" max="100" step="5" value={form.progress} onChange={set} />
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-light border" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn tf-btn">{task ? 'Update' : 'Save'}</button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default TaskModal;
