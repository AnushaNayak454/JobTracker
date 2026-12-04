import React from 'react';
import { formatDisplayDate } from '../services/formatters';
import StatusBadge from './StatusBadge';

function ApplicationTable({
  applications,
  isLoading,
  selectedStatus,
  updatingStatusId,
  onStatusChange,
  onEdit,
  onDelete,
}) {
  if (isLoading) {
    return (
      <div className="empty-state" role="status">
        <div className="spinner" aria-hidden="true" />
        <p>Loading applications...</p>
      </div>
    );
  }

  if (applications.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-title">
          {selectedStatus === 'All'
            ? 'No job applications yet'
            : `No applications with "${selectedStatus}" status`}
        </p>
        <p className="empty-subtitle">
          {selectedStatus === 'All'
            ? 'Use the form to add your first job application and start tracking your progress.'
            : 'Try selecting another status filter or add a new application.'}
        </p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="applications-table">
        <thead>
          <tr>
            <th>Company</th>
            <th>Job Role</th>
            <th>Applied Date</th>
            <th>Status</th>
            <th className="actions-col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {applications.map((app) => (
            <tr key={app._id}>
              <td>
                <div className="company-cell">
                  <span className="company-name">{app.companyName}</span>
                  {app.description && (
                    <p className="company-desc" title={app.description}>
                      {app.description}
                    </p>
                  )}
                </div>
              </td>
              <td className="role-cell">{app.jobRole}</td>
              <td className="date-cell">{formatDisplayDate(app.appliedDate)}</td>
              <td>
                <StatusBadge
                  status={app.status}
                  disabled={updatingStatusId === app._id}
                  ariaLabel={`Update status for ${app.companyName} ${app.jobRole}`}
                  onChange={(newStatus) => onStatusChange(app._id, newStatus)}
                />
              </td>
              <td className="actions-col">
                <div className="action-buttons">
                  <button
                    type="button"
                    className="btn btn-sm btn-outline"
                    onClick={() => onEdit(app)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-danger-outline"
                    onClick={() => onDelete(app)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ApplicationTable;
