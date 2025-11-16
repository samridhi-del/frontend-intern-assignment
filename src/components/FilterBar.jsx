import React from 'react';
import { SearchIcon, ChevronDownIcon, TagIcon } from './icons';

const FilterBar = ({
  categories,
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  sortOrder,       // still passed through, even if not used here
  onSortChange,    // ^
  priceFilter,
  onPriceFilterChange,
  showOnlySale,
  onShowOnlySaleChange,
}) => {
  return (
    <div className="bg-white dark:bg-[#1a1f2c] p-4 rounded-xl shadow-md">
      <div className="flex flex-col gap-6">
        {/* Search Input */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search by name..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-gray-100 dark:bg-background text-gray-900 dark:text-headline rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-paragraph" />
        </div>

        {/* Category Select */}
        <div className="relative">
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="w-full bg-gray-100 dark:bg-background text-gray-900 dark:text-headline rounded-lg py-3 px-4 appearance-none focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <ChevronDownIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-paragraph pointer-events-none" />
        </div>

        {/* Price Filter Select */}
        <div className="relative">
          <select
            value={priceFilter}
            onChange={(e) => onPriceFilterChange(e.target.value)}
            className="w-full bg-gray-100 dark:bg-background text-gray-900 dark:text-headline rounded-lg py-3 px-4 appearance-none focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">Any Price</option>
            <option value="under50">Under $50</option>
            <option value="50to200">$50 to $200</option>
            <option value="over200">Over $200</option>
          </select>
          <ChevronDownIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-paragraph pointer-events-none" />
        </div>

        {/* On Sale Toggle */}
        <button
          onClick={() => onShowOnlySaleChange(!showOnlySale)}
          className={`w-full flex items-center justify-center space-x-2 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-primary transition-colors ${
            showOnlySale
              ? 'bg-primary text-white'
              : 'bg-gray-100 dark:bg-background text-gray-900 dark:text-headline'
          }`}
        >
          <TagIcon className="w-5 h-5" />
          <span>On Sale</span>
        </button>
      </div>
    </div>
  );
};

export default FilterBar;
