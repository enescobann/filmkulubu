import React from 'react';

const Pagination = ({ currentPage, totalPages, onPageChange, onPageSizeChange, showsPerPage }) => {
  return (
    <div className="pagination-controls">
      <div className="page-size-selector">
        <label htmlFor="showsPerPage">Sayfa Başına:</label>
        <select 
          id="showsPerPage" 
          value={showsPerPage}
          onChange={(e) => onPageSizeChange(e.target.value)}
        >
          <option value="6">6</option>
          <option value="12">12</option>
          <option value="18">18</option>
        </select>
      </div>
      <div className="pagination">
        <button onClick={() => onPageChange(1)} disabled={currentPage === 1}>İlk</button>
        <button onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1}>Geri</button>
        <span> Sayfa {currentPage} / {totalPages} </span>
        <button onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages}>İleri</button>
        <button onClick={() => onPageChange(totalPages)} disabled={currentPage === totalPages}>Son</button>
      </div>
    </div>
  );
};

export default Pagination;