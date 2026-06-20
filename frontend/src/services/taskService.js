import axios from 'axios';

const API_URL = 'http://localhost:5000/api/tasks';

// Helper to get auth header
const getAuthHeader = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  if (user && user.token) {
    return { Authorization: `Bearer ${user.token}` };
  }
  return {};
};

// Get all tasks (supports query filters)
const getTasks = async (params = {}) => {
  const response = await axios.get(API_URL, {
    headers: getAuthHeader(),
    params
  });
  return response.data;
};

// Create a new task
const createTask = async (taskData) => {
  const response = await axios.post(API_URL, taskData, {
    headers: getAuthHeader()
  });
  return response.data;
};

// Update task status
const updateTaskStatus = async (id, status) => {
  const response = await axios.put(`${API_URL}/${id}`, { status }, {
    headers: getAuthHeader()
  });
  return response.data;
};

// Delete a task
const deleteTask = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`, {
    headers: getAuthHeader()
  });
  return response.data;
};

// Get dashboard task statistics
const getTaskStats = async () => {
  const response = await axios.get(`${API_URL}/stats`, {
    headers: getAuthHeader()
  });
  return response.data;
};

const taskService = {
  getTasks,
  createTask,
  updateTaskStatus,
  deleteTask,
  getTaskStats
};

export default taskService;
