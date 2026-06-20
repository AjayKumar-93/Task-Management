const express = require('express');
const router = express.Router();
const {
  getTasks,
  createTask,
  updateTaskStatus,
  deleteTask,
  getTaskStats
} = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');

// Protect all routes below this line
router.use(protect);

// Stats route
router.route('/stats')
  .get(getTaskStats);

// Tasks routes mapping
router.route('/')
  .get(getTasks)
  .post(createTask);

router.route('/:id')
  .put(updateTaskStatus)
  .delete(deleteTask);

module.exports = router;
