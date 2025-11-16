import React from 'react';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav className="flex justify-center items-center space-x-2 my-8">
      {pageNumbers.map((number) => (
        <button
          key={number}
          onClick={() => onPageChange(number)}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            currentPage === number
              ? 'bg-primary text-white shadow-lg'
              : 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-paragraph hover:bg-primary/20 dark:hover:bg-primary/50'
          }`}
        >
          {number}
        </button>
      ))}
    </nav>
  );
};

export default Pagination;
