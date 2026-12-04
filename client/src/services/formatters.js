export const APPLICATION_STATUSES = ['Applied', 'Interview', 'Selected', 'Rejected'];

export const STATUS_FILTERS = ['All', ...APPLICATION_STATUSES];

/**
 * Format an ISO date string into a readable format (e.g., "Dec 3, 2026")
 * using UTC to prevent timezone day-shift issues.
 */
export const formatDisplayDate = (dateValue) => {
  if (!dateValue) return '—';
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return '—';

  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
};

/**
 * Convert an ISO date string or Date to YYYY-MM-DD for <input type="date">.
 */
export const toDateInputValue = (dateValue) => {
  if (!dateValue) return '';
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return '';
  return date.toISOString().split('T')[0];
};

/**
 * Return today's date in YYYY-MM-DD format.
 */
export const getTodayInputDate = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};
