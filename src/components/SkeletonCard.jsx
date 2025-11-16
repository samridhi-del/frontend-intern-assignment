import React from 'react';

const SkeletonCard = () => {
  return (
    <div className="w-full bg-gray-100 dark:bg-gray-800/50 rounded-xl shadow-lg overflow-hidden animate-pulse-fast">
      {/* Image placeholder */}
      <div className="w-full h-64 bg-gray-300 dark:bg-gray-700" />

      {/* Content placeholder */}
      <div className="p-4 space-y-3">
        <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-1/2"></div> {/* Category */}
        <div className="h-5 bg-gray-300 dark:bg-gray-700 rounded w-3/4"></div> {/* Title */}
        <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/3"></div> {/* Price */}
        <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded w-full mt-2"></div> {/* Rating */}
      </div>
    </div>
  );
};

export default SkeletonCard;
