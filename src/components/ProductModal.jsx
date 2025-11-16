import React from 'react';
import { CloseIcon, StarIcon } from './icons';

const ProductModal = ({ product, onClose }) => {
  if (!product) return null;

  return (
    <div
      className="fixed backdrop-blur-md inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-background rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col md:flex-row animate-slide-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 dark:text-paragraph hover:text-gray-900 dark:hover:text-headline transition-colors z-20"
          aria-label="Close modal"
        >
          <CloseIcon className="w-8 h-8" />
        </button>

        <div className="w-full md:w-1/2 p-8 bg-gray-100 dark:bg-[#2d3340] flex items-center justify-center">
          <img
            src={product.image}
            alt={product.title}
            className="max-w-full max-h-96 object-contain"
          />
        </div>

        <div className="w-full md:w-1/2 p-8 flex flex-col">
          <p className="text-sm text-primary uppercase tracking-widest">{product.category}</p>

          <h2 className="text-3xl font-bold text-gray-900 dark:text-headline mt-2">
            {product.title}
          </h2>

          <div className="flex items-center space-x-2 mt-4 text-yellow-400">
            <StarIcon className="w-6 h-6" />
            <span className="font-bold text-xl text-gray-700 dark:text-paragraph">
              {product.rating.rate}
            </span>
            <span className="text-md text-gray-500 dark:text-gray-400">
              ({product.rating.count} reviews)
            </span>
          </div>

          <p className="text-4xl font-black text-gray-900 dark:text-headline my-6">
            ${product.price.toFixed(2)}
          </p>

          <p className="text-gray-600 dark:text-paragraph flex-grow">
            {product.description}
          </p>

          <button className="mt-8 w-full bg-primary hover:bg-tertiary text-button-text font-bold py-3 px-4 rounded-lg transition-colors duration-300 text-lg">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;

