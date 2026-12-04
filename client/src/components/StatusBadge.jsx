import React from 'react';
import { APPLICATION_STATUSES } from '../services/formatters';

function StatusBadge({ status, onChange = null, disabled = false, ariaLabel = '' }) {
  const normalized = (status || 'Applied').toLowerCase();

  if (onChange) {
    return (
      <select
        aria-label={ariaLabel || `Change status from ${status}`}
        className={`status-badge status-select status-${normalized}`}
        value={status}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
      >
        {APPLICATION_STATUSES.map((statusOption) => (
          <option key={statusOption} value={statusOption}>
            {statusOption}
          </option>
        ))}
      </select>
    );
  }

  return <span className={`status-badge status-${normalized}`}>{status}</span>;
}

export default StatusBadge;
