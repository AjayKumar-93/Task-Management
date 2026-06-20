import React, { useState, useEffect } from 'react';
import taskService from '../services/taskService';
import TaskCard from '../components/TaskCard';
import Loader from '../components/Loader';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    Pending: 0,
    'In Progress': 0,
    Completed: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('desc'); // desc = Newest First, asc = Oldest First
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [successMessage, setSuccessMessage] = useState(null);

  // Fetch tasks and statistics
  const loadDashboardData = async () => {
    try {
      setLoading(true);
      // Fetch stats
      const statsData = await taskService.getTaskStats();
      setStats(statsData);

      // Fetch paginated, filtered, sorted, searched tasks
      const tasksData = await taskService.getTasks({
        status: filter,
        search,
        sort,
        page,
        limit: 6
      });

      setTasks(tasksData.tasks);
      setTotalPages(tasksData.pagination.totalPages);
      setError(null);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch dashboard data. Please verify if the API server is online.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, sort, page]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    loadDashboardData();
  };

  const handleSearchClear = () => {
    setSearch('');
    setPage(1);
    // Directly fetch data with empty search
    setTimeout(() => {
      loadDashboardData();
    }, 0);
  };

  // Update status handler
  const handleUpdateStatus = async (id, newStatus) => {
    try {
      await taskService.updateTaskStatus(id, newStatus);
      showTemporarySuccess(`Task status updated to "${newStatus}"!`);
      loadDashboardData();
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
        showTemporarySuccess('Task deleted successfully!');
        loadDashboardData();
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

      {/* Statistics Block */}
      <div className="row g-3 mb-4">
        <div className="col-6 col-lg-3">
          <div className="card border-0 shadow-sm h-100 transition-all hover-lift bg-primary-subtle text-primary border-start border-primary border-3">
            <div className="card-body py-3 d-flex align-items-center justify-content-between">
              <div>
                <h6 className="text-muted fw-semibold mb-1">Total Tasks</h6>
                <h3 className="fw-bold mb-0">{stats.total}</h3>
              </div>
              <div className="fs-1 opacity-50"><i className="bi bi-grid-fill"></i></div>
            </div>
          </div>
        </div>

        <div className="col-6 col-lg-3">
          <div className="card border-0 shadow-sm h-100 transition-all hover-lift bg-warning-subtle text-warning-emphasis border-start border-warning border-3">
            <div className="card-body py-3 d-flex align-items-center justify-content-between">
              <div>
                <h6 className="text-muted fw-semibold mb-1">Pending</h6>
                <h3 className="fw-bold mb-0">{stats.Pending}</h3>
              </div>
              <div className="fs-1 opacity-50"><i className="bi bi-clock-history"></i></div>
            </div>
          </div>
        </div>

        <div className="col-6 col-lg-3">
          <div className="card border-0 shadow-sm h-100 transition-all hover-lift bg-info-subtle text-info-emphasis border-start border-info border-3">
            <div className="card-body py-3 d-flex align-items-center justify-content-between">
              <div>
                <h6 className="text-muted fw-semibold mb-1">In Progress</h6>
                <h3 className="fw-bold mb-0">{stats['In Progress']}</h3>
              </div>
              <div className="fs-1 opacity-50"><i className="bi bi-hourglass-split"></i></div>
            </div>
          </div>
        </div>

        <div className="col-6 col-lg-3">
          <div className="card border-0 shadow-sm h-100 transition-all hover-lift bg-success-subtle text-success border-start border-success border-3">
            <div className="card-body py-3 d-flex align-items-center justify-content-between">
              <div>
                <h6 className="text-muted fw-semibold mb-1">Completed</h6>
                <h3 className="fw-bold mb-0">{stats.Completed}</h3>
              </div>
              <div className="fs-1 opacity-50"><i className="bi bi-check-circle-fill"></i></div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters, Search and Sorting Control Panel */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-3">
          <div className="row g-3 align-items-center">
            {/* Status Tabs */}
            <div className="col-12 col-xl-6">
              <div className="nav nav-pills d-flex gap-1 flex-wrap">
                {['All', 'Pending', 'In Progress', 'Completed'].map((status) => (
                  <button
                    key={status}
                    onClick={() => {
                      setFilter(status);
                      setPage(1);
                    }}
                    className={`nav-link px-3 py-2 fw-semibold d-flex align-items-center gap-2 flex-grow-1 flex-md-grow-0 justify-content-center ${filter === status ? 'active btn-primary' : 'text-secondary hover-bg-light'}`}
                  >
                    <span>{status}</span>
                    <span className={`badge ${filter === status ? 'bg-white text-primary' : 'bg-secondary-subtle text-dark-emphasis'}`}>
                      {status === 'All' ? stats.total : stats[status] || 0}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Search Input and Sort Dropdown */}
            <div className="col-12 col-xl-6">
              <div className="d-flex flex-column flex-md-row gap-2.5">
                {/* Search Form */}
                <form onSubmit={handleSearchSubmit} className="d-flex gap-1.5 flex-grow-1">
                  <div className="input-group">
                    <span className="input-group-text bg-light border-end-0">
                      <i className="bi bi-search text-muted"></i>
                    </span>
                    <input
                      type="text"
                      className="form-control bg-light border-start-0 ps-0"
                      placeholder="Search title / description..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                    {search && (
                      <button
                        type="button"
                        onClick={handleSearchClear}
                        className="btn btn-light border-top border-bottom border-end border-secondary-subtle"
                        title="Clear search"
                      >
                        <i className="bi bi-x-lg text-muted"></i>
                      </button>
                    )}
                  </div>
                  <button type="submit" className="btn btn-secondary px-3.5">
                    Search
                  </button>
                </form>

                {/* Sort selector */}
                <div className="d-flex align-items-center gap-2">
                  <label htmlFor="sortSelect" className="text-nowrap fs-7 fw-semibold text-muted mb-0">Sort By:</label>
                  <select
                    id="sortSelect"
                    className="form-select bg-light border-secondary-subtle"
                    value={sort}
                    onChange={(e) => {
                      setSort(e.target.value);
                      setPage(1);
                    }}
                  >
                    <option value="desc">Newest First</option>
                    <option value="asc">Oldest First</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      {loading ? (
        <Loader message="Fetching your project tasks..." />
      ) : tasks.length === 0 ? (
        <div className="card border-0 shadow-sm text-center py-5 px-4 my-4">
          <div className="card-body">
            <div className="mb-4">
              <i className="bi bi-clipboard-x text-muted" style={{ fontSize: '4.5rem' }}></i>
            </div>
            <h3 className="fw-bold mb-2">
              {stats.total === 0 ? 'No tasks yet' : 'No matching tasks'}
            </h3>
            <p className="text-muted mx-auto mb-4" style={{ maxWidth: '400px' }}>
              {stats.total === 0
                ? "Your workspace is completely empty. Create a task now and start tracking your project's progress!"
                : `There are currently no tasks matching your filters or search keywords. Try clearing search or changing the filter.`}
            </p>
            {stats.total === 0 && (
              <Link to="/add-task" className="btn btn-primary px-4 py-2 fw-semibold">
                Create First Task
              </Link>
            )}
          </div>
        </div>
      ) : (
        <>
          {/* Task Cards Grid */}
          <div className="row g-4 mb-4">
            {tasks.map((task) => (
              <div key={task._id} className="col-12 col-md-6 col-lg-4">
                <TaskCard
                  task={task}
                  onUpdateStatus={handleUpdateStatus}
                  onDelete={handleDelete}
                />
              </div>
            ))}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="d-flex justify-content-center mt-5">
              <nav aria-label="Page navigation">
                <ul className="pagination shadow-sm rounded border-0 gap-1.5">
                  <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
                    <button
                      className="page-link border-0 rounded py-2 px-3 fw-semibold"
                      onClick={() => setPage(prev => Math.max(prev - 1, 1))}
                      disabled={page === 1}
                    >
                      <i className="bi bi-chevron-left"></i> Previous
                    </button>
                  </li>
                  {[...Array(totalPages)].map((_, i) => (
                    <li key={i} className={`page-item ${page === i + 1 ? 'active' : ''}`}>
                      <button
                        className="page-link border-0 rounded py-2 px-3.5 fw-bold"
                        onClick={() => setPage(i + 1)}
                      >
                        {i + 1}
                      </button>
                    </li>
                  ))}
                  <li className={`page-item ${page === totalPages ? 'disabled' : ''}`}>
                    <button
                      className="page-link border-0 rounded py-2 px-3 fw-semibold"
                      onClick={() => setPage(prev => Math.min(prev + 1, totalPages))}
                      disabled={page === totalPages}
                    >
                      Next <i className="bi bi-chevron-right"></i>
                    </button>
                  </li>
                </ul>
              </nav>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Dashboard;
