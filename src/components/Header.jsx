import React from 'react';
import { HeartIcon, BagIcon } from './icons';
import ThemeToggle from './ThemeToggle';

const Header = ({ favoriteCount, onFavoritesClick, theme, toggleTheme }) => {
  return (
    <header className="py-6 px-4 md:px-8 flex justify-between items-center bg-white/80 dark:bg-background/80 backdrop-blur-sm sticky top-0 z-30">
      <div className="flex items-center space-x-3">
        <BagIcon className="w-8 h-8 text-primary" />
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-headline tracking-tight">
          Samridhi's<span className="text-primary">Dash</span>
        </h1>
      </div>

      <div className="flex items-center space-x-2">
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />

        <button
          onClick={onFavoritesClick}
          className="relative p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
          aria-label="View favorites"
        >
          <HeartIcon className="w-7 h-7 text-secondary" />

          {favoriteCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-tertiary text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {favoriteCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;
