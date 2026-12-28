const express = require('express');
const router = express.Router();
const {
  getTasks,
  createTask,
  updateTask,
  toggleStatus,
  deleteTask,
} = require('../controllers/taskController');

// GET all tasks (supports ?priority=&status=&search=)
router.get('/', getTasks);

// POST create a new task
router.post('/', createTask);

// PUT full update of a task by ID
router.put('/:id', updateTask);

// PATCH toggle task status (Pending <-> Done) by ID
router.patch('/:id', toggleStatus);

// DELETE a task by ID
router.delete('/:id', deleteTask);

module.exports = router;
