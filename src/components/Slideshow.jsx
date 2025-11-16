import React, { useState, useEffect } from 'react';

const bgColors = [
  '#2a3b4b',
  '#4b2a3b',
  '#3b4b2a',
  '#2a2a4b',
  '#4b4b2a',
];

const Slideshow = ({ products, onShopNow }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (products.length === 0) return;

    const intervalId = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % products.length);
    }, 3000);

    return () => clearInterval(intervalId);
  }, [products.length]);

  if (products.length === 0) {
    return (
      <div className="relative w-full h-[60vh] bg-gray-200 dark:bg-[#1a1f2c] rounded-2xl overflow-hidden mb-8 animate-pulse-fast" />
    );
  }

  const currentProduct = products[currentIndex];

  return (
    <div
      className="relative w-full h-[60vh] rounded-2xl overflow-hidden shadow-2xl mb-8 transition-colors duration-1000 ease-in-out"
      style={{ backgroundColor: bgColors[currentIndex % bgColors.length] }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />

      {products.map((product, index) => (
        <img
          key={product.id}
          src={product.image}
          alt={product.title}
          className={`absolute inset-0 w-full h-full object-contain p-12 transition-all duration-1000 ease-in-out ${
            index === currentIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        />
      ))}

      <div className="absolute inset-0 z-20 flex flex-col items-center justify-end p-8 text-center pointer-events-none">
        <button
          onClick={() => onShopNow(currentProduct.category)}
          className="bg-secondary hover:bg-tertiary text-button-text font-bold py-4 px-10 rounded-full transition-all duration-300 text-xl uppercase tracking-wider shadow-lg transform hover:scale-105 animate-pulse pointer-events-auto"
          style={{ animationDuration: '2s' }}
          aria-label={`Shop now for ${currentProduct.category}`}
        >
          Shop Now
        </button>

        <div className="mt-6 flex space-x-3">
          {products.map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'bg-primary scale-125' : 'bg-gray-400/50 dark:bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Slideshow;
