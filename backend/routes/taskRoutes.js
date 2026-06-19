const express = require('express');
const router = express.Router();
const {
  getTasks,
  createTask,
  updateTaskStatus,
  deleteTask
} = require('../controllers/taskController');

// Routes mapping
router.route('/')
  .get(getTasks)
  .post(createTask);

router.route('/:id')
  .put(updateTaskStatus)
  .delete(deleteTask);

module.exports = router;
