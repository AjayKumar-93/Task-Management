import React, { useState, useEffect } from 'react';
import taskService from '../services/taskService';
import TaskCard from '../components/TaskCard';
import Loader from '../components/Loader';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('All');
  const [successMessage, setSuccessMessage] = useState(null);

  // Fetch tasks
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await taskService.getTasks();
      setTasks(data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch tasks from the server. Please check if the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Update status handler
  const handleUpdateStatus = async (id, newStatus) => {
    try {
      const updatedTask = await taskService.updateTaskStatus(id, newStatus);
      setTasks(prevTasks =>
        prevTasks.map(t => (t._id === id ? updatedTask : t))
      );
      showTemporarySuccess(`Task status updated to "${newStatus}"!`);
    } catch (err) {
      console.error(err);
      setError('Failed to update task status. Please try again.');
    }
  };

  // Delete task handler
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await taskService.deleteTask(id);
        setTasks(prevTasks => prevTasks.filter(t => t._id !== id));
        showTemporarySuccess('Task deleted successfully!');
      } catch (err) {
        console.error(err);
        setError('Failed to delete the task. Please try again.');
      }
    }
  };

  // Show temporary success message
  const showTemporarySuccess = (msg) => {
    setSuccessMessage(msg);
    setTimeout(() => {
      setSuccessMessage(null);
    }, 3000);
  };

  // Filter logic
  const filteredTasks = tasks.filter(task => {
    if (filter === 'All') return true;
    return task.status === filter;
  });

  // Calculate task status counts
  const getCounts = (status) => {
    if (status === 'All') return tasks.length;
    return tasks.filter(t => t.status === status).length;
  };

  return (
    <div className="container py-4">
      {/* Page Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3 mb-4">
        <div>
          <h1 className="h2 fw-bold mb-1">Project Dashboard</h1>
          <p className="text-muted mb-0">Track and manage your tasks efficiently.</p>
        </div>
        <Link to="/add-task" className="btn btn-primary d-flex align-items-center gap-2 px-4 py-2 fw-semibold shadow-sm">
          <i className="bi bi-plus-circle-fill"></i>
          <span>Add New Task</span>
        </Link>
      </div>

      {/* Notifications / Alerts */}
      {successMessage && (
        <div className="alert alert-success alert-dismissible fade show border-0 shadow-sm d-flex align-items-center mb-4" role="alert">
          <i className="bi bi-check-circle-fill me-2 fs-5 text-success"></i>
          <div>{successMessage}</div>
          <button type="button" className="btn-close" onClick={() => setSuccessMessage(null)} aria-label="Close"></button>
        </div>
      )}

      {error && (
        <div className="alert alert-danger alert-dismissible fade show border-0 shadow-sm d-flex align-items-center mb-4" role="alert">
          <i className="bi bi-exclamation-triangle-fill me-2 fs-5 text-danger"></i>
          <div>{error}</div>
          <button type="button" className="btn-close" onClick={() => setError(null)} aria-label="Close"></button>
        </div>
      )}

      {/* Status Filter Tabs */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-2">
          <div className="nav nav-pills d-flex gap-1 flex-wrap">
            {['All', 'Pending', 'In Progress', 'Completed'].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`nav-link px-3 py-2 fw-semibold d-flex align-items-center gap-2 flex-grow-1 flex-sm-grow-0 justify-content-center ${filter === status ? 'active btn-primary' : 'text-secondary hover-bg-light'}`}
              >
                <span>{status}</span>
                <span className={`badge ${filter === status ? 'bg-white text-primary' : 'bg-secondary-subtle text-dark-emphasis'}`}>
                  {getCounts(status)}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      {loading ? (
        <Loader message="Fetching your project tasks..." />
      ) : filteredTasks.length === 0 ? (
        <div className="card border-0 shadow-sm text-center py-5 px-4 my-4">
          <div className="card-body">
            <div className="mb-4">
              <i className="bi bi-clipboard-x text-muted" style={{ fontSize: '4.5rem' }}></i>
            </div>
            <h3 className="fw-bold mb-2">
              {tasks.length === 0 ? 'No tasks yet' : 'No matching tasks'}
            </h3>
            <p className="text-muted mx-auto mb-4" style={{ maxWidth: '400px' }}>
              {tasks.length === 0
                ? "Your workspace is completely empty. Create a task now and start tracking your project's progress!"
                : `There are currently no tasks with "${filter}" status. Try changing the filter tab above.`}
            </p>
            {tasks.length === 0 && (
              <Link to="/add-task" className="btn btn-primary px-4 py-2 fw-semibold">
                Create First Task
              </Link>
            )}
          </div>
        </div>
      ) : (
        /* Task Cards Grid */
        <div className="row g-4">
          {filteredTasks.map((task) => (
            <div key={task._id} className="col-12 col-md-6 col-lg-4">
              <TaskCard
                task={task}
                onUpdateStatus={handleUpdateStatus}
                onDelete={handleDelete}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
