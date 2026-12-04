import React from 'react';

const SUMMARY_CONFIG = [
  {
    key: 'Total',
    label: 'Total Applications',
    accentClass: 'card-total',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  },
  {
    key: 'Applied',
    label: 'Applied',
    accentClass: 'card-applied',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="22" y1="2" x2="11" y2="13" />
        <polygon points="22 2 15 22 11 13 2 9 22 2" />
      </svg>
    ),
  },
  {
    key: 'Interview',
    label: 'Interview',
    accentClass: 'card-interview',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    key: 'Selected',
    label: 'Selected',
    accentClass: 'card-selected',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
  {
    key: 'Rejected',
    label: 'Rejected',
    accentClass: 'card-rejected',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="15" y1="9" x2="9" y2="15" />
        <line x1="9" y1="9" x2="15" y2="15" />
      </svg>
    ),
  },
];

function SummaryCards({ counts }) {
  return (
    <section className="summary-grid" aria-label="Application summary">
      {SUMMARY_CONFIG.map((item) => (
        <div key={item.key} className={`summary-card ${item.accentClass}`}>
          <div className="summary-card-top">
            <span className="summary-label">{item.label}</span>
            <span className="summary-icon" aria-hidden="true">
              {item.icon}
            </span>
          </div>
          <strong className="summary-value">{counts[item.key] ?? 0}</strong>
        </div>
      ))}
    </section>
  );
}

export default SummaryCards;
