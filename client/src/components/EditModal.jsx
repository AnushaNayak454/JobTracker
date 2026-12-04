import React from 'react';
import ApplicationForm from './ApplicationForm';

function EditModal({ application, onClose, onSave, isSubmitting, serverError }) {
  if (!application) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-modal-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 id="edit-modal-title" className="modal-title">
            Edit Application
          </h2>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close modal"
            disabled={isSubmitting}
          >
            &times;
          </button>
        </div>

        <ApplicationForm
          initialData={application}
          submitLabel="Update Application"
          onSubmit={(updatedValues) => onSave(application._id, updatedValues)}
          onCancel={onClose}
          isSubmitting={isSubmitting}
          serverError={serverError}
        />
      </div>
    </div>
  );
}

export default EditModal;
