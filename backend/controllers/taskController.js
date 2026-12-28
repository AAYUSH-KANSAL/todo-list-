const Task = require('../models/taskModel');

// GET /api/tasks?priority=&status=&search=
const getTasks = async (req, res, next) => {
  try {
    const { priority, status, search } = req.query;
    const filter = {};
    if (priority && priority !== 'All') filter.priority = priority;
    if (status && status !== 'All') {
      filter[status === 'Pending' || status === 'Done' ? 'simpleStatus' : 'detailedStatus'] = status;
    }
    if (search) filter.name = { $regex: search, $options: 'i' };

    res.json(await Task.find(filter).sort({ createdAt: 1 }));
  } catch (err) {
    next(err);
  }
};

// POST /api/tasks
const createTask = async (req, res, next) => {
  try {
    res.status(201).json(await Task.create(req.body));
  } catch (err) {
    next(err);
  }
};

// PUT /api/tasks/:id
const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (err) {
    next(err);
  }
};

// PATCH /api/tasks/:id (toggle Pending <-> Done)
const toggleStatus = async (req, res, next) => {
  try {
    const { simpleStatus } = req.body;
    const update = { simpleStatus };
    if (simpleStatus === 'Done') {
      update.detailedStatus = 'Done';
      update.progress = 100;
    }
    const task = await Task.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true,
    });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/tasks/:id
const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Task deleted' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getTasks, createTask, updateTask, toggleStatus, deleteTask };
