import React from 'react';
import { STATUS_FILTERS } from '../services/formatters';

function StatusFilter({ selectedStatus, onSelectStatus, counts }) {
  return (
    <div className="filter-bar" role="tablist" aria-label="Filter applications by status">
      {STATUS_FILTERS.map((status) => {
        const isActive = selectedStatus === status;
        const label = status === 'All' ? 'All Applications' : status;
        const count = status === 'All' ? counts.Total : counts[status] ?? 0;

        return (
          <button
            key={status}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`filter-btn ${isActive ? 'active' : ''}`}
            onClick={() => onSelectStatus(status)}
          >
            <span>{label}</span>
            <span className="filter-count">{count}</span>
          </button>
        );
      })}
    </div>
  );
}

export default StatusFilter;
