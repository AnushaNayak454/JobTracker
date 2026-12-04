import React, { useEffect, useState } from 'react';
import {
  APPLICATION_STATUSES,
  getTodayInputDate,
  toDateInputValue,
} from '../services/formatters';

const createInitialState = (initialData) => ({
  companyName: initialData?.companyName || '',
  jobRole: initialData?.jobRole || '',
  appliedDate: initialData?.appliedDate
    ? toDateInputValue(initialData.appliedDate)
    : getTodayInputDate(),
  status: initialData?.status || 'Applied',
  description: initialData?.description || '',
});

function ApplicationForm({
  onSubmit,
  initialData = null,
  submitLabel = 'Save Application',
  onCancel = null,
  isSubmitting = false,
  serverError = '',
}) {
  const [formData, setFormData] = useState(() => createInitialState(initialData));
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setFormData(createInitialState(initialData));
    setErrors({});
  }, [initialData]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};

    if (!formData.companyName.trim()) {
      nextErrors.companyName = 'Company Name is required.';
    }
    if (!formData.jobRole.trim()) {
      nextErrors.jobRole = 'Job Role is required.';
    }
    if (!formData.appliedDate) {
      nextErrors.appliedDate = 'Applied Date is required.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    const succeeded = await onSubmit({
      companyName: formData.companyName.trim(),
      jobRole: formData.jobRole.trim(),
      appliedDate: formData.appliedDate,
      status: formData.status,
      description: formData.description.trim(),
    });

    if (succeeded && !initialData) {
      setFormData(createInitialState(null));
      setErrors({});
    }
  };

  const idPrefix = initialData ? 'edit' : 'add';

  return (
    <form onSubmit={handleSubmit} className="app-form" noValidate>
      {serverError && (
        <div className="alert alert-error" role="alert">
          {serverError}
        </div>
      )}

      <div className="form-group">
        <label htmlFor={`${idPrefix}-companyName`} className="form-label">
          Company Name <span className="required">*</span>
        </label>
        <input
          id={`${idPrefix}-companyName`}
          name="companyName"
          type="text"
          className={`form-control ${errors.companyName ? 'is-invalid' : ''}`}
          placeholder="e.g. Google, Infosys, Stripe"
          value={formData.companyName}
          onChange={handleChange}
          disabled={isSubmitting}
        />
        {errors.companyName && <p className="field-error">{errors.companyName}</p>}
      </div>

      <div className="form-group">
        <label htmlFor={`${idPrefix}-jobRole`} className="form-label">
          Job Role <span className="required">*</span>
        </label>
        <input
          id={`${idPrefix}-jobRole`}
          name="jobRole"
          type="text"
          className={`form-control ${errors.jobRole ? 'is-invalid' : ''}`}
          placeholder="e.g. Frontend Developer Intern"
          value={formData.jobRole}
          onChange={handleChange}
          disabled={isSubmitting}
        />
        {errors.jobRole && <p className="field-error">{errors.jobRole}</p>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor={`${idPrefix}-appliedDate`} className="form-label">
            Applied Date <span className="required">*</span>
          </label>
          <input
            id={`${idPrefix}-appliedDate`}
            name="appliedDate"
            type="date"
            className={`form-control ${errors.appliedDate ? 'is-invalid' : ''}`}
            value={formData.appliedDate}
            onChange={handleChange}
            disabled={isSubmitting}
          />
          {errors.appliedDate && <p className="field-error">{errors.appliedDate}</p>}
        </div>

        <div className="form-group">
          <label htmlFor={`${idPrefix}-status`} className="form-label">
            Application Status
          </label>
          <select
            id={`${idPrefix}-status`}
            name="status"
            className="form-control"
            value={formData.status}
            onChange={handleChange}
            disabled={isSubmitting}
          >
            {APPLICATION_STATUSES.map((statusOption) => (
              <option key={statusOption} value={statusOption}>
                {statusOption}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor={`${idPrefix}-description`} className="form-label">
          Job Description <span className="optional">(optional)</span>
        </label>
        <textarea
          id={`${idPrefix}-description`}
          name="description"
          rows="3"
          className="form-control"
          placeholder="Key requirements, job link, or interview notes..."
          value={formData.description}
          onChange={handleChange}
          disabled={isSubmitting}
        />
      </div>

      <div className="form-actions">
        {onCancel && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </button>
        )}
        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}

export default ApplicationForm;
