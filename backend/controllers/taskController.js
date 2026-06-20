const Task = require('../models/Task');
const mongoose = require('mongoose');

// @desc    Get all tasks for logged-in user (supports search, pagination, sort)
// @route   GET /api/tasks
// @access  Private
const getTasks = async (req, res) => {
  try {
    const { search, sort, page = 1, limit = 6, status } = req.query;
    
    // Base query filters for the logged-in user
    const query = { user: req.user.id };

    // Status filter
    if (status && status !== 'All') {
      query.status = status;
    }

    // Search filter
    if (search && search.trim() !== '') {
      const regex = new RegExp(search.trim(), 'i');
      query.$or = [
        { title: regex },
        { description: regex }
      ];
    }

    // Sort options
    let sortOption = { created_at: -1 }; // default: Newest first
    if (sort === 'asc') {
      sortOption = { created_at: 1 }; // Oldest first
    }

    // Pagination calculations
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const skip = (pageNum - 1) * limitNum;

    // Fetch matching tasks count and paginated task items
    const totalTasks = await Task.countDocuments(query);
    const tasks = await Task.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(limitNum);

    res.status(200).json({
      tasks,
      pagination: {
        totalTasks,
        totalPages: Math.ceil(totalTasks / limitNum),
        currentPage: pageNum,
        limit: limitNum
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error while fetching tasks.', error: error.message });
  }
};

// @desc    Create a new task for logged-in user
// @route   POST /api/tasks
// @access  Private
const createTask = async (req, res) => {
  try {
    const { title, description, status } = req.body;

    // Manual input validation helper check
    if (!title || title.trim() === '') {
      return res.status(400).json({ message: 'Task title is required.' });
    }

    if (!description || description.trim().length < 20) {
      return res.status(400).json({ message: 'Description must be at least 20 characters long.' });
    }

    const validStatuses = ['Pending', 'In Progress', 'Completed'];
    if (status && !validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status value. Must be Pending, In Progress, or Completed.' });
    }

    const newTask = new Task({
      user: req.user.id,
      title: title.trim(),
      description: description.trim(),
      status: status || 'Pending'
    });

    const savedTask = await newTask.save();
    res.status(201).json(savedTask);
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ message: messages.join(' ') });
    }
    res.status(500).json({ message: 'Server error while creating task.', error: error.message });
  }
};

// @desc    Update task status for logged-in user
// @route   PUT /api/tasks/:id
// @access  Private
const updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const { id } = req.params;

    // Validate request body contains status
    if (!status) {
      return res.status(400).json({ message: 'Status value is required to update.' });
    }

    const validStatuses = ['Pending', 'In Progress', 'Completed'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status value. Must be Pending, In Progress, or Completed.' });
    }

    const task = await Task.findOne({ _id: id, user: req.user.id });

    if (!task) {
      return res.status(404).json({ message: 'Task not found or unauthorized.' });
    }

    task.status = status;
    const updatedTask = await task.save();

    res.status(200).json(updatedTask);
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid task ID format.' });
    }
    res.status(500).json({ message: 'Server error while updating task status.', error: error.message });
  }
};

// @desc    Delete a task for logged-in user
// @route   DELETE /api/tasks/:id
// @access  Private
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await Task.findOne({ _id: id, user: req.user.id });

    if (!task) {
      return res.status(404).json({ message: 'Task not found or unauthorized.' });
    }

    await Task.findByIdAndDelete(id);

    res.status(200).json({ message: 'Task deleted successfully.', id });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid task ID format.' });
    }
    res.status(500).json({ message: 'Server error while deleting task.', error: error.message });
  }
};

// @desc    Get dashboard statistics for logged-in user
// @route   GET /api/tasks/stats
// @access  Private
const getTaskStats = async (req, res) => {
  try {
    const userId = req.user.id;

    const stats = await Task.aggregate([
      { $match: { user: new mongoose.Types.ObjectId(userId) } },
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    const result = {
      total: 0,
      Pending: 0,
      'In Progress': 0,
      Completed: 0
    };

    stats.forEach(item => {
      result[item._id] = item.count;
      result.total += item.count;
    });

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: 'Server error while calculating statistics.', error: error.message });
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTaskStatus,
  deleteTask,
  getTaskStats
};
