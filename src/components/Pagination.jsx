import { ChevronsLeft, ChevronsRight, ChevronLeft, ChevronRight } from 'lucide-react';

function Pagination({
  currentPage,
  totalPages,
  pageSize,
  pageSizeOptions,
  totalItems,
  startIndex,
  endIndex,
  onPageChange,
  onPageSizeChange
}) {
  const isFirstPage = currentPage <= 1;
  const isLastPage = currentPage >= totalPages;
  const displayStart = totalItems === 0 ? 0 : startIndex + 1;

  return (
    <nav className="pagination-bar" aria-label="Pagination">
      <div className="page-size-control">
        <label htmlFor="page-size">Rows</label>
        <select
          id="page-size"
          value={pageSize}
          onChange={(event) => onPageSizeChange(Number(event.target.value))}
        >
          {pageSizeOptions.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </div>

      <p className="page-summary">
        Showing {displayStart}-{endIndex} of {totalItems}
      </p>

      <div className="page-buttons">
        <button className="icon-button" type="button" aria-label="First page" disabled={isFirstPage} onClick={() => onPageChange(1)}>
          <ChevronsLeft size={18} />
        </button>
        <button className="icon-button" type="button" aria-label="Previous page" disabled={isFirstPage} onClick={() => onPageChange(currentPage - 1)}>
          <ChevronLeft size={18} />
        </button>
        <span className="page-index">Page {currentPage} of {totalPages}</span>
        <button className="icon-button" type="button" aria-label="Next page" disabled={isLastPage} onClick={() => onPageChange(currentPage + 1)}>
          <ChevronRight size={18} />
        </button>
        <button className="icon-button" type="button" aria-label="Last page" disabled={isLastPage} onClick={() => onPageChange(totalPages)}>
          <ChevronsRight size={18} />
        </button>
      </div>
    </nav>
  );
}

export default Pagination;
