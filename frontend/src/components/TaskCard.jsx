import React from 'react';

const TaskCard = ({ task, onUpdateStatus, onDelete }) => {
  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-success-subtle text-success border border-success-subtle';
      case 'In Progress':
        return 'bg-primary-subtle text-primary border border-primary-subtle';
      case 'Pending':
      default:
        return 'bg-warning-subtle text-warning-emphasis border border-warning-subtle';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Completed':
        return 'bi-check-circle-fill';
      case 'In Progress':
        return 'bi-hourglass-split';
      case 'Pending':
      default:
        return 'bi-clock-history';
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <div className="card h-100 shadow-sm border-0 hover-lift transition-all">
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-3">
          <span className={`badge rounded-pill px-2.5 py-1 fs-7 fw-semibold d-inline-flex align-items-center gap-1.5 ${getStatusBadgeClass(task.status)}`}>
            <i className={`bi ${getStatusIcon(task.status)}`}></i>
            {task.status}
          </span>
          <small className="text-muted fs-7">
            <i className="bi bi-calendar3 me-1"></i>
            {formatDate(task.created_at)}
          </small>
        </div>

        <h5 className="card-title fw-bold mb-2 text-wrap-break-word">{task.title}</h5>
        <p className="card-text text-muted flex-grow-1 text-wrap-break-word font-size-15" style={{ whiteSpace: 'pre-line' }}>
          {task.description}
        </p>

        <div className="mt-4 pt-3 border-top d-flex gap-2">
          {task.status !== 'Completed' && (
            <button
              onClick={() => onUpdateStatus(task._id, 'Completed')}
              className="btn btn-sm btn-outline-success d-flex align-items-center justify-content-center flex-grow-1 py-2 fw-semibold"
              title="Mark as Completed"
            >
              <i className="bi bi-check2-circle me-1.5 fs-6"></i> Complete
            </button>
          )}
          {task.status === 'Completed' && (
            <button
              onClick={() => onUpdateStatus(task._id, 'In Progress')}
              className="btn btn-sm btn-outline-primary d-flex align-items-center justify-content-center flex-grow-1 py-2 fw-semibold"
              title="Reopen Task"
            >
              <i className="bi bi-arrow-counterclockwise me-1.5 fs-6"></i> Reopen
            </button>
          )}
          {task.status === 'Pending' && (
            <button
              onClick={() => onUpdateStatus(task._id, 'In Progress')}
              className="btn btn-sm btn-outline-primary d-flex align-items-center justify-content-center flex-grow-1 py-2 fw-semibold"
              title="Start Task"
            >
              <i className="bi bi-play-circle me-1.5 fs-6"></i> Start
            </button>
          )}
          
          <button
            onClick={() => onDelete(task._id)}
            className="btn btn-sm btn-outline-danger d-flex align-items-center justify-content-center px-3"
            title="Delete Task"
          >
            <i className="bi bi-trash3-fill"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
