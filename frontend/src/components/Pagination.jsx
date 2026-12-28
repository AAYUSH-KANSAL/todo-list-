import React from 'react';

// Reusable pagination (5 items per page)
const Pagination = ({ page, total, perPage = 5, onChange }) => {
  const pages = Math.max(1, Math.ceil(total / perPage));
  const start = total === 0 ? 0 : (page - 1) * perPage + 1;
  const end = Math.min(page * perPage, total);

  return (
    <div className="d-flex flex-wrap justify-content-between align-items-center mt-3 gap-2">
      <small className="text-muted">Showing {start} to {end} of {total} tasks</small>
      <div className="d-flex gap-1">
        <button className="btn btn-sm btn-outline-secondary" disabled={page === 1} onClick={() => onChange(page - 1)}>
          Previous
        </button>
        {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            className={`btn btn-sm ${page === n ? 'btn-primary' : 'btn-outline-secondary'}`}
            onClick={() => onChange(n)}
          >
            {n}
          </button>
        ))}
        <button className="btn btn-sm btn-outline-secondary" disabled={page === pages} onClick={() => onChange(page + 1)}>
          Next
        </button>
      </div>
    </div>
  );
};

export default Pagination;
