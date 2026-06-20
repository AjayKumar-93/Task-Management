const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User'
  },
  title: {
    type: String,
    required: [true, 'Task title is required.'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Task description is required.'],
    minlength: [20, 'Description must be at least 20 characters long.'],
    trim: true
  },
  status: {
    type: String,
    required: [true, 'Task status is required.'],
    enum: {
      values: ['Pending', 'In Progress', 'Completed'],
      message: 'Status must be either Pending, In Progress, or Completed.'
    },
    default: 'Pending'
  },
  created_at: {
    type: Date,
    default: Date.now
  }
});

// Avoid Mongoose pluralizing collection name to anything else if requested as 'tasks'
module.exports = mongoose.model('Task', taskSchema, 'tasks');
