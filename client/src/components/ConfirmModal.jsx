import React from 'react';

function ConfirmModal({ application, onCancel, onConfirm, isDeleting }) {
  if (!application) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
      onClick={onCancel}
    >
      <div className="modal-card modal-card-sm" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 id="confirm-modal-title" className="modal-title">
            Delete Application
          </h2>
          <button
            type="button"
            className="modal-close"
            onClick={onCancel}
            aria-label="Close modal"
            disabled={isDeleting}
          >
            &times;
          </button>
        </div>

        <p className="confirm-message">
          Are you sure you want to delete your application for{' '}
          <strong>{application.jobRole}</strong> at{' '}
          <strong>{application.companyName}</strong>? This action cannot be undone.
        </p>

        <div className="form-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={isDeleting}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={onConfirm}
            disabled={isDeleting}
          >
            {isDeleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
