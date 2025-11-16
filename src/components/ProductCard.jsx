import React from 'react';
import { HeartIcon, StarIcon } from './icons';

const ProductCard = ({ product, onSelect, isFavorite, onToggleFavorite, isOnSale }) => {
  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    onToggleFavorite(product.id);
  };

  return (
    <div 
      className="group bg-white dark:bg-[#2d3340] rounded-xl shadow-lg overflow-hidden cursor-pointer transform hover:-translate-y-2 transition-all duration-300 relative"
      onClick={() => onSelect(product)}
    >
      {isOnSale && (
        <div className="absolute top-3 left-3 bg-tertiary text-white text-xs font-bold px-2 py-1 rounded-full z-10 animate-pulse">
          SALE
        </div>
      )}

      <div className="absolute top-3 right-3 z-10">
        <button 
          onClick={handleFavoriteClick} 
          className={`p-2 rounded-full transition-colors duration-300 ${
            isFavorite 
              ? 'bg-secondary/90 text-white' 
              : 'bg-black/30 text-white hover:bg-secondary/70'
          }`}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <HeartIcon className="w-6 h-6" />
        </button>
      </div>

      <div className="h-64 overflow-hidden bg-white">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-300"
        />
      </div>

      <div className="p-4 bg-gray-50 dark:bg-background">
        <p className="text-xs text-primary uppercase tracking-widest">{product.category}</p>
        <h3 className="text-lg font-bold text-gray-900 dark:text-headline truncate mt-1">
          {product.title}
        </h3>

        <div className="flex items-center justify-between mt-3">
          <p className="text-2xl font-black text-gray-900 dark:text-headline">
            ${product.price.toFixed(2)}
          </p>

          <div className="flex items-center space-x-1 text-yellow-400">
            <StarIcon className="w-5 h-5" />
            <span className="font-bold text-gray-600 dark:text-paragraph">
              {product.rating.rate}
            </span>
            <span className="text-xs text-gray-500">
              ({product.rating.count})
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
