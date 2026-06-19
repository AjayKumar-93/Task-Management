import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import taskService from '../services/taskService';

const AddTask = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'Pending'
  });

  const [errors, setErrors] = useState({
    title: '',
    description: ''
  });

  const [touched, setTouched] = useState({
    title: false,
    description: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const navigate = useNavigate();

  // Validate single field helper
  const validateField = (name, value) => {
    let errorMsg = '';
    if (name === 'title') {
      if (!value || value.trim() === '') {
        errorMsg = 'Title is required.';
      }
    } else if (name === 'description') {
      if (!value || value.trim() === '') {
        errorMsg = 'Description is required.';
      } else if (value.trim().length < 20) {
        errorMsg = `Description must be at least 20 characters. Current length: ${value.trim().length}/20`;
      }
    }
    return errorMsg;
  };

  // Input change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (touched[name]) {
      const errorMsg = validateField(name, value);
      setErrors(prev => ({ ...prev, [name]: errorMsg }));
    }
  };

  // Input blur/focus-out handler (mark as touched to show errors)
  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    const errorMsg = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: errorMsg }));
  };

  // Check form validity before submission
  const isFormValid = () => {
    const titleError = validateField('title', formData.title);
    const descError = validateField('description', formData.description);

    setErrors({
      title: titleError,
      description: descError
    });

    setTouched({
      title: true,
      description: true
    });

    return !titleError && !descError;
  };

  // Form submission handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError(null);

    if (!isFormValid()) {
      return;
    }

    try {
      setIsSubmitting(true);
      await taskService.createTask(formData);
      setSubmitSuccess(true);
      // Redirect to dashboard after 1.5 seconds
      setTimeout(() => {
        navigate('/');
      }, 1500);
    } catch (err) {
      console.error(err);
      if (err.response && err.response.data && err.response.data.message) {
        setSubmitError(err.response.data.message);
      } else {
        setSubmitError('Failed to create the task. Please verify if the API server is online.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-8">
          {/* Breadcrumbs / Back button */}
          <div className="mb-4">
            <Link to="/" className="text-decoration-none text-muted d-inline-flex align-items-center gap-1.5 fw-medium">
              <i className="bi bi-arrow-left"></i>
              Back to Dashboard
            </Link>
          </div>

          <div className="card border-0 shadow-sm">
            <div className="card-body p-4 p-md-5">
              <div className="mb-4 border-bottom pb-3">
                <h1 className="h3 fw-bold mb-1">Create a New Task</h1>
                <p className="text-muted mb-0">Fill in the fields below to add a task to the project board.</p>
              </div>

              {/* Status Alerts */}
              {submitSuccess && (
                <div className="alert alert-success border-0 shadow-sm d-flex align-items-center mb-4" role="alert">
                  <i className="bi bi-check-circle-fill me-2 fs-5 text-success"></i>
                  <div>Task created successfully! Redirecting to Dashboard...</div>
                </div>
              )}

              {submitError && (
                <div className="alert alert-danger border-0 shadow-sm d-flex align-items-center mb-4" role="alert">
                  <i className="bi bi-exclamation-triangle-fill me-2 fs-5 text-danger"></i>
                  <div>{submitError}</div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                {/* Task Title */}
                <div className="mb-4">
                  <label htmlFor="title" className="form-label fw-semibold">
                    Task Title <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Enter short, descriptive title (e.g., Implement Login API)"
                    className={`form-control form-control-lg py-2.5 ${touched.title && errors.title ? 'is-invalid' : touched.title && !errors.title ? 'is-valid' : ''}`}
                    disabled={isSubmitting || submitSuccess}
                  />
                  {touched.title && errors.title && (
                    <div className="invalid-feedback fw-medium mt-1.5">
                      <i className="bi bi-exclamation-circle me-1"></i>
                      {errors.title}
                    </div>
                  )}
                </div>

                {/* Description */}
                <div className="mb-4">
                  <label htmlFor="description" className="form-label fw-semibold">
                    Task Description <span className="text-danger">*</span>
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows="5"
                    value={formData.description}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Provide a detailed description of what needs to be done. (At least 20 characters)"
                    className={`form-control ${touched.description && errors.description ? 'is-invalid' : touched.description && !errors.description ? 'is-valid' : ''}`}
                    disabled={isSubmitting || submitSuccess}
                  ></textarea>
                  <div className="d-flex justify-content-between align-items-center mt-1.5">
                    {touched.description && errors.description ? (
                      <div className="invalid-feedback d-block fw-medium m-0">
                        <i className="bi bi-exclamation-circle me-1"></i>
                        {errors.description}
                      </div>
                    ) : (
                      <div className="form-text text-muted m-0">
                        Describe the requirements, steps to reproduce, or acceptance criteria.
                      </div>
                    )}
                    <small className={`fw-medium ${formData.description.trim().length < 20 ? 'text-muted' : 'text-success'}`}>
                      {formData.description.trim().length}/20 chars
                    </small>
                  </div>
                </div>

                {/* Status Selection */}
                <div className="mb-4">
                  <label htmlFor="status" className="form-label fw-semibold">Initial Status</label>
                  <select
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="form-select form-select-lg py-2.5"
                    disabled={isSubmitting || submitSuccess}
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                  <div className="form-text text-muted mt-1.5">
                    Choose the starting status phase for this task.
                  </div>
                </div>

                {/* Submit and Cancel Actions */}
                <div className="d-flex flex-column flex-sm-row justify-content-end gap-3 mt-5 pt-3 border-top">
                  <Link
                    to="/"
                    className={`btn btn-light px-4 py-2.5 fw-semibold ${isSubmitting || submitSuccess ? 'disabled' : ''}`}
                  >
                    Cancel
                  </Link>
                  <button
                    type="submit"
                    className="btn btn-primary px-4 py-2.5 fw-semibold d-flex align-items-center justify-content-center gap-2 shadow-sm"
                    disabled={isSubmitting || submitSuccess}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                        <span>Saving Task...</span>
                      </>
                    ) : (
                      <>
                        <i className="bi bi-check-circle-fill"></i>
                        <span>Create Task</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddTask;
