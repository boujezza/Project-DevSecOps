import React from "react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  paginate: (pageNumber: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  paginate,
}) => {
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="join flex items-center justify-center py-10">
      {pageNumbers.map((pageNumber) => (
        <input
          key={pageNumber}
          className="join-item btn btn-square"
          type="radio"
          name="options"
          aria-label={pageNumber.toString()}
          checked={pageNumber === currentPage}
          onChange={() => paginate(pageNumber)}
        />
      ))}
    </div>
  );
};

export default Pagination;
