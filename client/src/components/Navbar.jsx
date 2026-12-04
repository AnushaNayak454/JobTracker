import React from 'react';

function Navbar({ totalCount, user, onLogout }) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <div className="brand">
          <div className="brand-icon" aria-hidden="true">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
            </svg>
          </div>
          <div>
            <h1 className="brand-title">Job Application Tracker</h1>
            <p className="brand-subtitle">Organize and monitor your career pipeline</p>
          </div>
        </div>

        <div className="navbar-meta">
          <span className="navbar-pill">
            <strong>{totalCount}</strong> {totalCount === 1 ? 'Application' : 'Applications'} Tracked
          </span>
          {user && (
            <div className="navbar-user">
              <span className="navbar-user-name">{user.name}</span>
              <button type="button" className="btn btn-sm btn-outline" onClick={onLogout}>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
